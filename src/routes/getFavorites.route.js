const { FavoriteModel, MonumentModel, UserModel } = require('../db/sequelize');
const { handleError } = require('../../helper');

module.exports = (app) => {
    app.get('/api/favorites', async (req, res) => {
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
            // Récupérer tous les favoris de l'utilisateur avec les détails des monuments
            const favorites = await FavoriteModel.findAll({
                where: {
                    userId: userId
                },
                include: [{
                    model: MonumentModel,
                    as: 'monument',
                    attributes: ['id', 'title', 'country', 'city', 'buildYear', 'picture', 'description', 'created']
                }],
                order: [['created', 'DESC']]
            });

            // Formater la réponse pour inclure les détails du monument
            const formattedFavorites = favorites.map(favorite => ({
                id: favorite.id,
                monument: favorite.monument,
                addedAt: favorite.created
            }));

            const message = `${favorites.length} monument(s) trouvé(s) dans vos favoris.`;
            res.status(200).json({ message, data: formattedFavorites });

        } catch (error) {
            const message = "Impossible de récupérer vos favoris. Réessayez dans quelques instants.";
            return handleError(res, error, message);
        }
    });
};

