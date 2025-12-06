import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Types
interface QuoteRequest {
  serviceType: string;
  homeDetails: {
    propertyType: string;
    squareFootage: number;
    floors: number;
    zones: number;
    currentFuelType: string;
    insulationQuality: string;
    homeAge: string;
  };
  equipment: {
    brand: string;
    brandTier: string;
    systemType: string;
    efficiencyLevel: string;
  };
  pricing: {
    basePrice: { min: number; max: number };
    finalPrice: { min: number; max: number };
  };
  contactInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
}

interface BookingRequest {
  contactInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    preferredContact: string;
    bestTime: string;
  };
  serviceType: string;
  preferredDate?: string;
  notes?: string;
}

// Health check endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'HVAC Wizard API is running!', status: 'ok' });
});

// Get current rebate data
app.get('/api/rebates', (_req: Request, res: Response) => {
  const rebates = {
    massSave: {
      heatPump: {
        standard: 1250,
        highEfficiency: 2500,
        ultraHighEfficiency: 4000,
      },
      fuelSwitchingBonus: {
        oil: 2000,
        propane: 1500,
        electric: 0,
        gas: 1000,
      },
    },
    federalTaxCredit: {
      percentage: 0.30,
      maxAmount: 2000,
    },
    incomeQualified: {
      multiplier: 1.5,
      maxIncome: 80000,
    },
  };
  res.json(rebates);
});

// Submit quote request
app.post('/api/quote', (req: Request<{}, {}, QuoteRequest>, res: Response) => {
  const quoteData = req.body;
  
  // In production, this would save to a database and send notifications
  console.log('Quote request received:', JSON.stringify(quoteData, null, 2));
  
  // Generate a quote ID
  const quoteId = `QT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  res.json({
    success: true,
    quoteId,
    message: 'Your quote request has been received. We will contact you within 24 hours.',
    estimatedResponse: '24 hours',
  });
});

// Submit booking request
app.post('/api/booking', (req: Request<{}, {}, BookingRequest>, res: Response) => {
  const bookingData = req.body;
  
  // In production, this would save to a database and send notifications
  console.log('Booking request received:', JSON.stringify(bookingData, null, 2));
  
  // Generate a booking ID
  const bookingId = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  res.json({
    success: true,
    bookingId,
    message: 'Your site assessment has been scheduled. We will confirm the date and time shortly.',
    nextSteps: [
      'You will receive a confirmation email',
      'A technician will call to confirm the appointment',
      'Please have access to your current HVAC system ready',
    ],
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

