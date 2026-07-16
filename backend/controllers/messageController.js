const { db } = require("../config/firebase");
const { FieldValue } = require("firebase-admin/firestore");
const { analyzeMessage } = require("../services/perspectiveService");

async function sendMessage(req, res) {

    try {

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                success: false,
                message: "Mensagem vazia"
            });
        }
        const scores = await analyzeMessage(text);
        console.log(scores);

        if (
            scores.toxicity > 0.85 ||
            scores.insult > 0.80 ||
            scores.profanity > 0.90 ||
            scores.threat > 0.60 ||
            scores.identityAttack > 0.80
        ) {
            return res.status(400).json({
                success: false,
                message: "Sua mensagem foi bloqueada por violar as diretrizes da comunidade."
            });
}

        const message = {
            text: text,

            uid: req.user.uid,

            name: req.user.name || "Usuário",

            photo: req.user.picture || "",

            createdAt: FieldValue.serverTimestamp()
        };
        console.log(req.user);


        await db.collection("messages").add(message);


        return res.json({
            success: true,
            message: "Mensagem enviada"
        });


    } catch(error) {

        console.error("ERRO FIRESTORE:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
}


module.exports = {
    sendMessage
};