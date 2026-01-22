import Client from '../model/clientModel.js'

export const create = async (req, res) => {
    try {
        const newClient = new Client(req.body)
        const { name } = newClient;

        const nameExists = await Client.findOne({ name });
        if (nameExists) {
            return res.status(409).json({ message: 'Client with the same name already exists.' })
        }
        const savedData = await Client.save();
        res.status(201).json(savedData);
    } catch (error) {
        res.status(400).json({ errorMessage: error.message })
    }
}

export const getAllClients = async (req, res) => {
    try{
        const clientData = await Client.find();

        if(!clientData || clientData.length === 0){
            return res.status(404).json({ message: 'No clients found' });
        }
        res.status(200).json(clientData);
    }catch (error) {
        res.status(400).json({ errorMessage: error.message })
    }
}

export const getClientById = async (req, res) => {
    try{
        const id = req.params.id;
        const clientExists = await Client.findById(id);

        if(!clientExists){
            return res.status(404).json({ message: 'Client not found' });
        }
        res.status(200).json(clientExists);
    }catch(error){
        res.status(400).json({ errorMessage: error.message })
    }
}