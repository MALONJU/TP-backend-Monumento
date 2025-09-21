const { FavoriteModel, MonumentModel, UserModel } = require('../db/sequelize');
const { handleError } = require('../../helper');

module.exports = (app) => {
    app.post('/api/favorites/:monumentId', async (req, res) => {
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

            // Vérifier si le favori existe déjà
            const existingFavorite = await FavoriteModel.findOne({
                where: {
                    userId: userId,
                    monumentId: monumentId
                }
            });

            if (existingFavorite) {
                return res.status(400).json({ 
                    message: "Ce monument est déjà dans vos favoris.", 
                    data: null 
                });
            }

            // Créer le favori
            const favorite = await FavoriteModel.create({
                userId: userId,
                monumentId: monumentId
            });

            const message = `Le monument ${monument.title} a été ajouté à vos favoris.`;
            res.status(201).json({ message, data: favorite });

        } catch (error) {
            const message = "Le monument n'a pas pu être ajouté aux favoris. Réessayez dans quelques instants.";
            return handleError(res, error, message);
        }
    });
};

