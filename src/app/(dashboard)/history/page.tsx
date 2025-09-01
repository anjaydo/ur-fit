'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Target, TrendingUp, Filter } from 'lucide-react';
import { useState } from 'react';

// Mock data - replace with actual data from API
const mockHistory = [
  {
    id: 1,
    date: '2024-01-20',
    type: 'Upper Body Strength',
    duration: '65 min',
    category: 'Strength Training',
    notes: 'Great session, felt strong on bench press',
    performance: 85,
  },
  {
    id: 2,
    date: '2024-01-18',
    type: 'Lower Body Power',
    duration: '55 min',
    category: 'Power Training',
    notes: 'Squats felt heavy today, need more recovery',
    performance: 70,
  },
  {
    id: 3,
    date: '2024-01-16',
    type: 'Full Body Circuit',
    duration: '75 min',
    category: 'Conditioning',
    notes: 'High intensity, great cardio workout',
    performance: 90,
  },
  {
    id: 4,
    date: '2024-01-14',
    type: 'Recovery Session',
    duration: '45 min',
    category: 'Recovery',
    notes: 'Light stretching and mobility work',
    performance: 80,
  },
  {
    id: 5,
    date: '2024-01-12',
    type: 'Upper Body Hypertrophy',
    duration: '70 min',
    category: 'Strength Training',
    notes: 'Focused on form and mind-muscle connection',
    performance: 88,
  },
  {
    id: 6,
    date: '2024-01-10',
    type: 'Cardio Session',
    duration: '40 min',
    category: 'Cardio',
    notes: '5K run, new personal best time',
    performance: 95,
  },
];

const categories = ['All', 'Strength Training', 'Power Training', 'Conditioning', 'Recovery', 'Cardio'];

export default function HistoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('2024-01');

  const filteredHistory = mockHistory.filter(workout => {
    const matchesCategory = selectedCategory === 'All' || workout.category === selectedCategory;
    const matchesMonth = workout.date.startsWith(selectedMonth);
    return matchesCategory && matchesMonth;
  });

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return 'text-green-600 bg-green-100';
    if (performance >= 80) return 'text-blue-600 bg-blue-100';
    if (performance >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getPerformanceLabel = (performance: number) => {
    if (performance >= 90) return 'Excellent';
    if (performance >= 80) return 'Great';
    if (performance >= 70) return 'Good';
    return 'Needs Work';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workout History</h1>
          <p className="text-muted-foreground">
            Track your fitness journey and analyze your progress over time
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredHistory.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredHistory.reduce((total, workout) => total + parseInt(workout.duration), 0)} min
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredHistory.length > 0 
                ? Math.round(filteredHistory.reduce((total, workout) => total + workout.performance, 0) / filteredHistory.length)
                : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trend</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+12%</div>
            <p className="text-xs text-muted-foreground">
              vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Workout History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Workouts</CardTitle>
          <CardDescription>
            Your workout sessions and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredHistory.map((workout) => (
              <div key={workout.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{workout.type}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(workout.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-medium">{workout.duration}</div>
                    <div className="text-muted-foreground">Duration</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="font-medium">{workout.category}</div>
                    <div className="text-muted-foreground">Category</div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(workout.performance)}`}>
                      {getPerformanceLabel(workout.performance)}
                    </div>
                    <div className="text-muted-foreground">{workout.performance}%</div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Repeat
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredHistory.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No workouts found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or start logging your workouts
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
