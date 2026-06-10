const { createClient } = require("@supabase/supabase-js")
const crypto = require("crypto")

function makeRoomId(code) {
  return crypto.createHash("md5").update(code + "_couple_room").digest("hex").slice(0, 12)
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")
  if (req.method === "OPTIONS") return res.status(200).end()
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" })

  // ========== 🔑 万能码（你自己用的，不占次数） ==========
  const MASTER_CODE = "COUPLE-2026-MASTER"
  const { code, deviceId } = req.body
  
  if (code && code.toUpperCase().trim() === MASTER_CODE) {
    const masterRoom = "room_master_" + crypto.createHash("md5").update(deviceId).digest("hex").slice(0, 8)
    return res.json({ success: true, room_id: masterRoom, message: "✅ 管理员模式" })
  }
  // ====================================================

  if (!code || !deviceId) return res.status(400).json({ error: "请输入激活码" })

  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
    const { data: records } = await supabase
      .from("activation_codes")
      .select("*")
      .eq("code", code.toUpperCase().trim())
      .eq("active", true)
      .limit(1)

    if (!records || records.length === 0) {
      return res.status(400).json({ error: "❌ 激活码无效" })
    }

    const record = records[0]
    const roomId = makeRoomId(code.toUpperCase().trim())

    if (record.device_ids && record.device_ids.includes(deviceId)) {
      return res.json({ success: true, room_id: roomId, message: "✅ 已激活" })
    }

    if (record.used_count >= record.max_uses) {
      return res.status(400).json({ error: "❌ 该激活码已达使用上限（2次）" })
    }

    const newDevices = [...(record.device_ids || []), deviceId]
    await supabase.from("activation_codes").update({
      used_count: record.used_count + 1, device_ids: newDevices
    }).eq("id", record.id)

    return res.json({ success: true, room_id: roomId, message: "🎉 激活成功！" })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: "服务器错误" })
  }
}
