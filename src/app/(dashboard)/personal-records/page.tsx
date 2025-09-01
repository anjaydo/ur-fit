'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trophy, TrendingUp, Calendar } from 'lucide-react';
import Link from 'next/link';

// Mock data - replace with actual data from API
const mockPRs = [
  {
    id: 1,
    name: 'Bench Press',
    key: 'kg',
    values: [
      { id: 1, value: '120', cdate: '2024-01-20' },
      { id: 2, value: '115', cdate: '2024-01-10' },
      { id: 3, value: '110', cdate: '2024-01-01' },
    ],
  },
  {
    id: 2,
    name: 'Squat',
    key: 'kg',
    values: [
      { id: 4, value: '160', cdate: '2024-01-18' },
      { id: 5, value: '155', cdate: '2024-01-08' },
      { id: 6, value: '150', cdate: '2023-12-28' },
    ],
  },
  {
    id: 3,
    name: 'Pull-ups',
    key: 'rep',
    values: [
      { id: 7, value: '15', cdate: '2024-01-15' },
      { id: 8, value: '12', cdate: '2024-01-05' },
      { id: 9, value: '10', cdate: '2023-12-25' },
    ],
  },
  {
    id: 4,
    name: '5K Run',
    key: 'time',
    values: [
      { id: 10, value: '22:30', cdate: '2024-01-12' },
      { id: 11, value: '23:15', cdate: '2024-01-02' },
      { id: 12, value: '24:00', cdate: '2023-12-22' },
    ],
  },
];

const getUnit = (key: string) => {
  switch (key) {
    case 'kg': return 'kg';
    case 'rep': return 'reps';
    case 'time': return '';
    default: return '';
  }
};

const formatValue = (value: string, key: string) => {
  if (key === 'time') return value;
  return `${value} ${getUnit(key)}`;
};

export default function PersonalRecordsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Personal Records</h1>
          <p className="text-muted-foreground">
            Track your best performances and celebrate progress
          </p>
        </div>
        <Button asChild>
          <Link href="/personal-records/new">
            <Plus className="mr-2 h-4 w-4" />
            New PR
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockPRs.map((pr) => (
          <Card key={pr.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl flex items-center">
                    <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
                    {pr.name}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {pr.key === 'kg' ? 'Weight' : pr.key === 'rep' ? 'Repetitions' : 'Time'}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Current PR */}
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {formatValue(pr.values[0].value, pr.key)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Current PR
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(pr.values[0].cdate).toLocaleDateString()}
                  </div>
                </div>

                {/* Progress */}
                {pr.values.length > 1 && (
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Progress
                    </div>
                    <div className="space-y-1">
                      {pr.values.slice(1, 4).map((value, index) => (
                        <div key={value.id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {formatValue(value.value, pr.key)}
                          </span>
                          <span className="text-muted-foreground">
                            {new Date(value.cdate).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Update PR
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  View History
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockPRs.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Trophy className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No personal records yet</h3>
            <p className="text-muted-foreground mb-4">
              Start tracking your best performances to see your progress
            </p>
            <Button asChild>
              <Link href="/personal-records/new">
                <Plus className="mr-2 h-4 w-4" />
                Log First PR
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
