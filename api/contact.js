export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Método no permitido"
        });
    }

    try {
        const { nickname, playerId } = req.body || {};

        if (
            typeof nickname !== "string" ||
            typeof playerId !== "string" ||
            !nickname.trim() ||
            !playerId.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Completa todos los campos"
            });
        }

        const webhook = process.env.DISCORD_WEBHOOK_URL;

        if (!webhook) {
            return res.status(500).json({
                success: false,
                message: "Error de configuración"
            });
        }

        const response = await fetch(webhook, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                embeds: [{
                    title: "⚔️ NUEVA SOLICITUD - UNBROKEN",
                    color: 5793266,
                    fields: [
                        {
                            name: "🎮 Nickname",
                            value: nickname.trim().slice(0, 200)
                        },
                        {
                            name: "🆔 ID de Free Fire",
                            value: playerId.trim().slice(0, 200)
                        }
                    ],
                    footer: {
                        text: "Sistema de reclutamiento UNBROKEN"
                    },
                    timestamp: new Date().toISOString()
                }],
                allowed_mentions: {
                    parse: []
                }
            })
        });

        if (!response.ok) {
            throw new Error("Error al enviar a Discord");
        }

        return res.status(200).json({
            success: true,
            message: "Solicitud enviada correctamente"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "No se pudo enviar la solicitud"
        });
    }
}