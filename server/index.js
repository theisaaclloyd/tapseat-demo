// server/index.js
const express = require('express');
const mqtt = require('mqtt');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory state storage
const seatStatus = {
  1: { occupied: false, lastUpdated: null },
  2: { occupied: false, lastUpdated: null },
  3: { occupied: false, lastUpdated: null },
  4: { occupied: false, lastUpdated: null }
};

const client = mqtt.connect(process.env.MQTT_URL);

client.on('connect', () => {
  console.log('Connected to MQTT broker');

  // Subscribe to seat action requests from clients
  client.subscribe('seat/action');

  // Subscribe to status requests from new clients
  client.subscribe('seat/status/request');
});

client.on('message', (topic, message) => {
  const data = JSON.parse(message.toString());

  switch (topic) {
    case 'seat/action':
      handleSeatAction(data);
      break;
    case 'seat/status/request':
      // Send current status to newly connected client
      client.publish('seat/status/response', JSON.stringify({
        type: 'full_status',
        seats: seatStatus,
        timestamp: new Date()
      }));
      break;
  }
});

function handleSeatAction(data) {
  const { seatId, action, timestamp = new Date() } = data;

  // Validate request
  if (!seatId || !action || !['occupy', 'vacate'].includes(action)) {
    console.error('Invalid seat action request:', data);
    return;
  }

  // Update seat status
  seatStatus[seatId] = {
    occupied: action === 'occupy',
    lastUpdated: timestamp
  };

  // Broadcast the update to all clients
  client.publish('seat/updates', JSON.stringify({
    type: 'seat_update',
    seatId,
    action,
    timestamp,
    seats: seatStatus // Include full state for consistency
  }));

  console.log(`Seat ${seatId} ${action}d at ${timestamp}`);
}

app.get('/health', (req, res) => {
  res.json({ status: 'UP' });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));