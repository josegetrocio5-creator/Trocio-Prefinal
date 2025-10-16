module.exports = (sequelize, DataTypes) => {
    const Player = sequelize.define("Player",{
        player_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        team_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        position: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })
    Player.associate = (models) => {
        Player.has(models.Team, {
            onDelete: "cascade"
        })
    }
}