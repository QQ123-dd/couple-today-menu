const { createClient } = require("@supabase/supabase-js")

function todayDateStr() {
  const d = new Date()
  d.setTime(d.getTime() + 8 * 3600000)
  return d.toISOString().split("T")[0]
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-room-id, x-device-id")
  if (req.method === "OPTIONS") return res.status(200).end()
  
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  const roomId = req.headers["x-room-id"] || req.query.room_id
  const deviceId = req.headers["x-device-id"] || req.query.device_id
  if (!roomId) return res.status(400).json({ error: "Missing room ID" })
  
  try {
    if (req.method === "GET") {
      const { data: orders } = await supabase
        .from("today_orders").select("*").eq("room_id", roomId).eq("order_date", todayDateStr()).order("created_at", { ascending: true })
      return res.json(orders || [])
    }
    
    if (req.method === "POST") {
      const { dish_name, nick_name } = req.body
      if (!dish_name) return res.status(400).json({ error: "\u8bf7\u8f93\u5165\u83dc\u540d" })
      const { data: order } = await supabase.from("today_orders").insert({
        room_id: roomId, device_id: deviceId || "unknown",
        nick_name: nick_name || "", dish_name: dish_name,
        order_date: todayDateStr()
      }).select().single()
      return res.json(order)
    }
    
    if (req.method === "DELETE") {
      const id = req.query.id
      if (!id) return res.status(400).json({ error: "Missing order ID" })
      await supabase.from("today_orders").delete().eq("id", id).eq("device_id", deviceId || "")
      return res.json({ success: true })
    }
    
    return res.status(405).json({ error: "Method not allowed" })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "\u670d\u52a1\u5668\u9519\u8bef" })
  }
}
