import petModel from "./models/Pet.js";

export default class Pet {
  constructor() {
    this.model = petModel;
  }

  get = (params) => this.model.find(params);
  getBy = (params) => this.model.findOne(params);
  save = (doc) => this.model.create(doc);
  update = (id, doc) => this.model.findByIdAndUpdate(id, { $set: doc });
  delete = (id) => this.model.findByIdAndDelete(id);
}
