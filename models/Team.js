module.exports = (sequelize, DataTypes) => {
    const Team = sequelize.define("Team",{
        team_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })
    Team.associate = (models) => {
        Team.hasMany(models.Match, {
            onDelete: "cascade"
        })
    }
}