export const BaseController = (service) => {
    return {

        async create(req, res) {
            try {
                const created = await service.create(req.body);
                res.status(201).json(created);
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        },

        async getAll(req, res) {
            try {
                const items = await service.getAll();
                res.json(items);
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        },

        async getById(req, res) {
            try {
                const item = await service.getById(req.params.id);
                if (!item) return res.status(404).json({ error: "Not found" });
                res.json(item);
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        },

        async update(req, res) {
            try {
                const updated = await service.update(req.params.id, req.body);
                res.json(updated);
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        },

        async remove(req, res) {
            try {
                await service.remove(req.params.id);
                res.json({ message: "Deleted" });
            } catch (err) {
                res.status(500).json({ error: err.message });
            }
        }

    };
};
