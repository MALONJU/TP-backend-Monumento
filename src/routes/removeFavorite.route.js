const { FavoriteModel, MonumentModel, UserModel } = require('../db/sequelize');
const { handleError } = require('../../helper');

module.exports = (app) => {
    app.delete('/api/favorites/:monumentId', async (req, res) => {
        const { monumentId } = req.params;
        const username = req.user.userName; // Récupéré depuis le middleware d'authentification

        try {
            // Récupérer l'utilisateur depuis la base de données
            const user = await UserModel.findOne({ where: { username } });
            if (!user) {
                return res.status(404).json({ 
                    message: "Utilisateur non trouvé.", 
                    data: null 
                });
            }
            const userId = user.id;
            // Vérifier si le monument existe
            const monument = await MonumentModel.findByPk(monumentId);
            if (!monument) {
                return res.status(404).json({ 
                    message: "Le monument demandé n'existe pas.", 
                    data: null 
                });
            }

            // Vérifier si le favori existe
            const favorite = await FavoriteModel.findOne({
                where: {
                    userId: userId,
                    monumentId: monumentId
                }
            });

            if (!favorite) {
                return res.status(404).json({ 
                    message: "Ce monument n'est pas dans vos favoris.", 
                    data: null 
                });
            }

            // Supprimer le favori
            await favorite.destroy();

            const message = `Le monument ${monument.title} a été supprimé de vos favoris.`;
            res.status(200).json({ message, data: null });

        } catch (error) {
            const message = "Le monument n'a pas pu être supprimé des favoris. Réessayez dans quelques instants.";
            return handleError(res, error, message);
        }
    });
};

