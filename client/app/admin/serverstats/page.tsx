import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const MetricsDashboard = ({ testResults, serverMetrics }) => {
  const [timeRange, setTimeRange] = useState('all');

  // Process latency data
  const latencyData = testResults.metrics.messageLatencies.map((latency, index) => ({
    index,
    latency,
    timestamp: new Date(testResults.metrics.browserMetrics[index]?.timestamp).toISOString()
  }));

  // Process CPU and memory data
  const resourceData = serverMetrics.metrics.cpu.map((cpu, index) => ({
    timestamp: new Date(cpu.timestamp).toISOString(),
    serverCPU: cpu.server,
    brokerCPU: cpu.broker,
    systemCPU: cpu.system,
    serverMemory: serverMetrics.metrics.memory[index].server / 1024 / 1024,
    brokerMemory: serverMetrics.metrics.memory[index].broker / 1024 / 1024,
  }));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Message Latency Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp" 
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#8884d8" 
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>CPU Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resourceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp" 
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  label={{ value: 'CPU %', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="serverCPU" 
                  stroke="#8884d8" 
                  name="Server CPU"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="brokerCPU" 
                  stroke="#82ca9d" 
                  name="MQTT Broker CPU"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="systemCPU" 
                  stroke="#ffc658" 
                  name="System CPU"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Memory Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resourceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp" 
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  label={{ value: 'Memory (MB)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="serverMemory" 
                  stroke="#8884d8" 
                  name="Server Memory"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="brokerMemory" 
                  stroke="#82ca9d" 
                  name="MQTT Broker Memory"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsDashboard;