
export default async function handler(req, res) {
  try {
    if (req.method !== "GET") {
      return res.status(405).json({
        success: false,
        message: "Method tidak diizinkan."
      });
    }

    const action = req.query.action || "ping";

    if (!["ping", "leaderboard"].includes(action)) {
      return res.status(403).json({
        success: false,
        message: "Aksi belum diizinkan."
      });
    }

    const scriptUrl = process.env.GAS_WEB_APP_URL;
    const apiKey = process.env.GAS_API_KEY;

    if (!scriptUrl || !apiKey) {
      return res.status(500).json({
        success: false,
        message: "Konfigurasi backend belum lengkap."
      });
    }

    const url = new URL(scriptUrl);
    url.searchParams.set("action", action);

    if (action === "leaderboard") {
      url.searchParams.set("key", apiKey);
    }

    const response = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow"
    });

    const result = await response.json();

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal menghubungkan database."
    });
  }
}
