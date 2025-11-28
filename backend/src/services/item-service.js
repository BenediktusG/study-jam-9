import { db } from "../application/firestore.js";

const collection = db.collection("items");

export const getAllItems = async () => {
  const snapshot = await collection.get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateItem = async (id, data) => {
  const itemData = {
    name: data.name,
    quantity: parseInt(data.quantity),
  };
  await collection.doc(id).update(itemData);
  return { id, ...itemData };
};

export const deleteItem = async (id) => {
  await collection.doc(id).delete();
  return { id };
};

// TODO: create item service
