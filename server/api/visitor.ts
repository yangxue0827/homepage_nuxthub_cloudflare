export default eventHandler(async (event) => {
  const db = event.context.cloudflare?.env?.DB

  if (!db) {
    throw createError({
      statusCode: 500,
      statusMessage: 'D1 database is not available'
    })
  }

  setResponseHeader(event, 'Cache-Control', 'no-store')

  const method = getMethod(event)

  if (method === 'POST') {
    const country = (
      getRequestHeader(event, 'cf-ipcountry') || 'XX'
    ).toUpperCase().slice(0, 2)

    if (country === 'CN') {
      await db
        .prepare(`
          INSERT INTO visitor_daily (country, day, views)
          VALUES (?, date('now'), 1)
          ON CONFLICT(country, day)
          DO UPDATE SET views = views + 1
        `)
        .bind(country)
        .run()
    }

    const row = await db
      .prepare(`
        SELECT COALESCE(SUM(views), 0) AS visits
        FROM visitor_daily
        WHERE country = 'CN'
      `)
      .first<{ visits: number }>()

    return {
      country,
      visits: Number(row?.visits ?? 0)
    }
  }

  if (method === 'GET') {
    const row = await db
      .prepare(`
        SELECT COALESCE(SUM(views), 0) AS visits
        FROM visitor_daily
        WHERE country = 'CN'
      `)
      .first<{ visits: number }>()

    return Number(row?.visits ?? 0)
  }

  throw createError({
    statusCode: 405,
    statusMessage: 'Method not allowed'
  })
})
