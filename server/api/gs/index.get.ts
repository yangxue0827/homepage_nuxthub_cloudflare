export default eventHandler(async (event) => {
  const { cloudflare } = event.context;
  const db = cloudflare.env.DB;
  const query = getQuery(event);
  try {
    if (query.type === "meta") {
      // await db.exec(
      //   "CREATE TABLE IF NOT EXISTS metainfo (scholar_id TEXT PRIMARY KEY, citedby INTEGER, hindex INTEGER, updated TEXT)"
      // );

      const results = await db
        .prepare("SELECT * FROM metainfo WHERE scholar_id = ?")
        .bind(query.userid)
        .first();

      return results;
    } else if (query.type === "paper") {
      // await db.exec(
      //   "CREATE TABLE IF NOT EXISTS paperinfo (gid TEXT PRIMARY KEY, num_citations INTEGER)"
      // );
      const results  = await db
        .prepare("SELECT * FROM paperinfo WHERE gid = ?")
        .bind(query.ggid)
        .first();

      return results;
    } else {
      return { errorValue: 0 };
    }
  } catch (error) {
    console.error("Failed to read cached GitHub data:", error);
    return null;
  }
});
