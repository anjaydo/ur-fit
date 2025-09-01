'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, BookOpen, Calendar, Search } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

// Mock data - replace with actual data from API
const mockStash = [
  {
    id: 1,
    content: 'Try superset: Bench Press + Bent Over Rows for better time efficiency',
    cdate: '2024-01-20',
    tags: ['strength', 'superset', 'efficiency'],
  },
  {
    id: 2,
    content: 'New mobility routine: 10 min dynamic stretching before every workout',
    cdate: '2024-01-18',
    tags: ['mobility', 'warmup', 'routine'],
  },
  {
    id: 3,
    content: 'Progressive overload tip: Increase weight by 2.5kg every 2 weeks for compound lifts',
    cdate: '2024-01-15',
    tags: ['progression', 'strength', 'tips'],
  },
  {
    id: 4,
    content: 'Recovery protocol: Ice bath for 10 min after intense leg days',
    cdate: '2024-01-12',
    tags: ['recovery', 'legs', 'protocol'],
  },
  {
    id: 5,
    content: 'Nutrition timing: Protein shake within 30 min post-workout for optimal muscle growth',
    cdate: '2024-01-10',
    tags: ['nutrition', 'timing', 'muscle'],
  },
];

export default function StashPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(mockStash.flatMap(item => item.tags)));

  const filteredStash = mockStash.filter(item => {
    const matchesSearch = item.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || item.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stash</h1>
          <p className="text-muted-foreground">
            Your personal collection of workout ideas, tips, and notes
          </p>
        </div>
        <Button asChild>
          <Link href="/stash/new">
            <Plus className="mr-2 h-4 w-4" />
            Add to Stash
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search your stash..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedTag === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTag(null)}
              >
                All
              </Button>
              {allTags.map(tag => (
                <Button
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stash Items */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredStash.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardDescription className="mt-2 line-clamp-3">
                    {item.content}
                  </CardDescription>
                </div>
                <BookOpen className="ml-4 h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  {new Date(item.cdate).toLocaleDateString()}
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {item.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Use in Program
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStash.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {searchTerm || selectedTag ? 'No matching items' : 'Your stash is empty'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || selectedTag 
                ? 'Try adjusting your search or filters'
                : 'Start building your collection of workout ideas and tips'
              }
            </p>
            {!searchTerm && !selectedTag && (
              <Button asChild>
                <Link href="/stash/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add First Item
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Add Section */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Add</CardTitle>
          <CardDescription>
            Quickly add a new item to your stash
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <textarea
              placeholder="What's on your mind? A new exercise, training tip, or workout idea..."
              className="w-full p-3 border border-input rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              rows={3}
            />
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Cancel</Button>
              <Button>Add to Stash</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
