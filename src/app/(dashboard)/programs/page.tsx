'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, BookOpen, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

// Mock data - replace with actual data from API
const mockPrograms = [
  {
    id: 1,
    name: 'Upper Body Strength',
    description: 'Focus on building upper body strength with compound movements',
    cdate: '2024-01-15',
    steps: 4,
    duration: '60 min',
    image: null,
  },
  {
    id: 2,
    name: 'Lower Body Power',
    description: 'Explosive lower body movements for power development',
    cdate: '2024-01-10',
    steps: 3,
    duration: '45 min',
    image: null,
  },
  {
    id: 3,
    name: 'Full Body Circuit',
    description: 'High-intensity full body workout for conditioning',
    cdate: '2024-01-05',
    steps: 6,
    duration: '75 min',
    image: null,
  },
];

export default function ProgramsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Programs</h1>
          <p className="text-muted-foreground">
            Create and manage your workout programs
          </p>
        </div>
        <Button asChild>
          <Link href="/programs/new">
            <Plus className="mr-2 h-4 w-4" />
            New Program
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockPrograms.map((program) => (
          <Card key={program.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl">{program.name}</CardTitle>
                  <CardDescription className="mt-2">
                    {program.description}
                  </CardDescription>
                </div>
                {program.image && (
                  <div className="ml-4 h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <BookOpen className="mr-2 h-4 w-4" />
                  {program.steps} steps
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4" />
                  {program.duration}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  Created {new Date(program.cdate).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link href={`/programs/${program.id}`}>
                    View Details
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Start Program
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockPrograms.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No programs yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first workout program to get started
            </p>
            <Button asChild>
              <Link href="/programs/new">
                <Plus className="mr-2 h-4 w-4" />
                Create Program
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
