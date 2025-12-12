const prisma = require('../prisma');
//controller functions for vehicle routes
exports.getAllVehicles = async (req, res) => {
  // Logic to get all vehicles
    try {
    const vehicle = await prisma.vehicle.findMany();

    res.json({
      status: 'success',
      message: 'Vehicles retrieved successfully',
      data: vehicle,
    });
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicles' },
    });
  }
};

exports.getVehicleById = async (req, res) => {
    const vehicleId = parseInt (req.params.id);
      if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid Vehicle id',
    });
   }
   try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });
    if (!vehicle) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }
    res.json({
      status: 'success',
      message: 'Vehicle retrieved successfully',
      data: vehicle,
    });
     } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicle' },
    });
}
    // Logic to get a vehicle by ID
    // res.send(`Get vehicle with ID: ${vehicleId}`);
};

exports.createVehicle = async (req, res) => {
    const { plateNumber, brand, model, vehicleType, capacity, status } = req.body || {};
    const newUser = await prisma.user.create({
      data: {
        plateNumber:plateNumber??null,
        brand,
        model,
        vehicleType,
        status
      }
    });
    // Logic to create a new vehicle
    res.send('Create a new vehicle');
};

exports.updateVehicle = (req, res) => {
    const vehicleId = req.params.id;
    const vehicleData = req.body;
    // Logic to update a vehicle by ID
    res.send(`Update vehicle with ID: ${vehicleId}`);
};

exports.deleteVehicle = (req, res) => {
    const vehicleId = req.params.id;
    // Logic to delete a vehicle by ID
    res.send(`Delete vehicle with ID: ${vehicleId}`);
};
