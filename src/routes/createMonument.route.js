const { MonumentModel } = require('../db/sequelize');
const { handleError } = require('../../helper');

// Fonction pour obtenir l'instance Socket.IO
const getSocketIO = () => {
    // Récupérer l'instance Socket.IO depuis le module global ou la passer en paramètre
    return global.io;
};

// Fonction pour définir l'instance Socket.IO
const setSocketIO = (ioInstance) => {
    global.io = ioInstance;
};

module.exports = (app) => {
    app.post('/api/monuments', async (req, res) => {
        const { monument } = req.body;

        try {

            const createdMonument = await MonumentModel.create(monument);

            // Envoyer une notification WebSocket à tous les clients connectés
            const io = getSocketIO();
            if (io) {
                io.emit('newMonument', {
                    event: 'newMonument',
                    data: {
                        id: createdMonument.id,
                        title: createdMonument.title,
                        description: createdMonument.description,
                        createdAt: createdMonument.created
                    }
                });
            }

            const message = `Le monument ${createdMonument.title} a bien été créé.`;
            res.status(201).json({ message, data: createdMonument });

        } catch (error) {
            const message = "Le monument n'a pas pu être créé. Réessayez dans quelques instants.";
            return handleError(res, error, message);
        }
    });
}   