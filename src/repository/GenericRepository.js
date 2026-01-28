import logger from "../utils/logger.js";

export default class GenericRepository {
  constructor(dao) {
    this.dao = dao;
  }

  get = (params) => {
    logger.debug("Repository get");
    return this.dao.get(params);
  };

  getBy = (params) => {
    logger.debug("Repository getBy");
    return this.dao.getBy(params);
  };

  create = (doc) => {
    logger.info("Repository create");
    return this.dao.save(doc);
  };

  createMany = (docs) => {
    logger.info(`Repository createMany → ${docs.length} documentos`);
    return this.dao.model.insertMany(docs);
  };

  update = (id, doc) => {
    return this.dao.update(id, doc);
  };

  delete = (id) => {
    return this.dao.delete(id);
  };
}
