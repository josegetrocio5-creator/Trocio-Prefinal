module.exports = (sequelize, DataTypes) => {
    const Match = sequelize.define("Match",{
        match_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        home_team_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        away_team_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        schedule_date: {
            type: DataTypes.STRING,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false
        },
        home_score: {
            type: DataTypes.STRING,
            allowNull: false
        },
        away_score: {
            type: DataTypes.STRING,
            allowNull: false
        },
        winner_id: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })
    Match.associate = (models) => {
        Match.has(models.Team, {
            onDelete: "cascade"
        })
    }
}