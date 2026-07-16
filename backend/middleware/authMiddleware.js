const { auth } = require("../config/firebase");


async function authMiddleware(req, res, next) {

    try {

        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({
                message: "Usuário não autenticado"
            });
        }


        const token = header.split("Bearer ")[1];


        const decodedToken = await auth.verifyIdToken(token);


        console.log("Usuário autenticado:", decodedToken.uid);


        req.user = decodedToken;


        next();


    } catch(error) {

        console.error("Erro auth:", error);

        return res.status(401).json({
            message: "Usuário não autenticado"
        });

    }

}


module.exports = authMiddleware;