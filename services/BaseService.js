import { db } from "../config/firebase.js";

export const BaseService = (collectionName) => {
    const collection = db.collection(collectionName);

    return {

        // CREATE
        async create(data) {
            const docRef = await collection.add(data);
            return { id: docRef.id, ...data };
        },

        // READ ALL
        async getAll() {
            const snapshot = await collection.get();
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        },

        // READ ONE
        async getById(id) {
            const doc = await collection.doc(id).get();
            if (!doc.exists) return null;
            return { id: doc.id, ...doc.data() };
        },

        // UPDATE
        async update(id, data) {
            await collection.doc(id).update(data);
            return { id, ...data };
        },

        // DELETE
        async remove(id) {
            await collection.doc(id).delete();
            return true;
        }
    };
};
