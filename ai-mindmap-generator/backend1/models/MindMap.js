module.exports = (sequelize, DataTypes) => {
  const MindMap = sequelize.define('MindMap', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    data: {
      type: DataTypes.JSON,
      allowNull: false
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: 'mindmaps',
    timestamps: true
  });

  MindMap.associate = (models) => {
    MindMap.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user'
    });
  };

  return MindMap;
};