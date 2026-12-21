import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { vector } from "@electric-sql/pglite-pgvector";

test("001 to 002 preserves existing knowledge, isolates tenants and caps reservations", async () => {
  const db = new PGlite({ extensions: { vector } });
  const migrate = (file: string) =>
    db.exec(readFileSync("supabase/migrations/" + file + ".sql", "utf8"));
  const u = "00000000-0000-4000-8000-000000000001";
  const v = "00000000-0000-4000-8000-000000000002";
  try {
    await db.exec(`create role authenticated; create role anon; create role service_role bypassrls;
 create schema auth; create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql as $$ select '${u}'::uuid $$;
 insert into auth.users values('${u}'),('${v}');`);
    await migrate("001_schema");
    await db.exec(`insert into businesses(id,user_id,name,website_url) values('${u}','${u}','A','https://a.com'),('${v}','${v}','B','https://b.com');
 insert into documents(business_id,url,content_chunk) values('${u}','a','legacy');`);
    await migrate("002_pilot");
    const vec = "[" + Array(1536).fill(1).join(",") + "]";
    await db.exec(`insert into documents(business_id,url,content_chunk,published_at) values
 ('${u}','a','approved',now()),('${v}','b','other tenant',now()),('${u}','a','stale',now()-interval '91 days');
 update documents set embedding='${vec}';set role authenticated;`);
    assert.deepEqual((await db.query("select name from businesses")).rows, [
      { name: "A" },
    ]);
    assert.equal((await db.query("select * from documents")).rows.length, 3);
    await assert.rejects(db.query("update businesses set verified=true"));
    await assert.rejects(
      db.query("select * from match_documents(null,'" + v + "',5)"),
    );
    await db.exec("set role anon");
    await assert.rejects(db.query("select * from businesses"));
    await db.exec("set role service_role");
    assert.deepEqual(
      (
        await db.query("select content_chunk from match_documents($1,$2,5)", [
          vec,
          u,
        ])
      ).rows,
      [{ content_chunk: "approved" }],
    );
    await db.query("select navi_record($1,true)", [u]);
    await db.query("select navi_record($1,false)", [u]);
    assert.deepEqual(
      (
        await db.query(
          "select responses,recommendations from navi_daily where business_id=$1",
          [u],
        )
      ).rows,
      [{ responses: 2, recommendations: 1 }],
    );
    const reserve = async () =>
      (await db.query("select navi_reserve('quota', 1, 1) as allowed")).rows;
    assert.deepEqual(await reserve(), [{ allowed: true }]);
    assert.deepEqual(await reserve(), [{ allowed: false }]);
  } finally {
    await db.close();
  }
});
