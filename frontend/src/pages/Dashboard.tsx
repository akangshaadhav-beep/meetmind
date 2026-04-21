import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Video, CheckSquare, Plus, TrendingUp, Clock, Sparkles, Bot } from 'lucide-react';
import { localDB } from '../lib/localStorage';
import { Meeting } from '../types';
import { format } from 'date-fns';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function Dashboard() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    const data = await localDB.getMeetings();
    setMeetings(data.slice(0, 5));
  };

  const stats = [
    {
      label: 'Total Meetings',
      value: meetings.length.toString(),
      icon: Video,
      color: 'from-blue-500 to-indigo-600',
      change: '+12%',
    },
    {
      label: 'Ready',
      value: meetings.filter(m => m.status === 'ready').length.toString(),
      icon: CheckSquare,
      color: 'from-emerald-500 to-teal-600',
      change: '+8%',
    },
    {
      label: 'Processing',
      value: meetings.filter(m => m.status === 'processing').length.toString(),
      icon: Clock,
      color: 'from-amber-500 to-orange-600',
      change: '0%',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here's what's happening with your meetings.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="lg" asChild>
            <Link to="/live">
              <Bot className="w-4 h-4" />
              Live Bot
            </Link>
          </Button>
          <Button size="lg" asChild>
            <Link to="/meetings/new">
              <Plus className="w-4 h-4" />
              New Meeting
            </Link>
          </Button>
        </div>
      </div>

      {/* AI Bot Feature Card */}
      <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-indigo-500/10">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                AI Meeting Bot
                <Badge variant="info" className="text-xs">Live Demo</Badge>
              </CardTitle>
              <CardDescription>Automatically join and record your meetings</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-300 mb-4">
            Our AI bot can automatically join your Zoom, Google Meet, or Teams meetings, record conversations, and generate summaries without manual input.
          </p>
          <div className="flex gap-2">
            <Button variant="default" asChild>
              <Link to="/live">
                <Sparkles className="w-4 h-4" />
                Try Live Bot
              </Link>
            </Button>
            <Button variant="outline">Learn More</Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-bold text-slate-100 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Meetings */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Meetings</CardTitle>
              <CardDescription>Your latest meeting summaries and insights</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/meetings">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {meetings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-slate-600" />
              </div>
              <p className="text-slate-400 mb-1">No meetings yet</p>
              <p className="text-sm text-slate-600 mb-4">Upload your first meeting to get started</p>
              <Button asChild>
                <Link to="/meetings/new">
                  <Plus className="w-4 h-4" />
                  Create Meeting
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {meetings.map((meeting) => (
                <Link
                  key={meeting.id}
                  to={`/meetings/${meeting.id}`}
                  className="block p-4 rounded-lg bg-slate-800/30 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-slate-200 mb-1 group-hover:text-blue-400 transition-colors">
                        {meeting.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {format(new Date(meeting.meeting_date), 'MMM d, yyyy • h:mm a')}
                      </p>
                    </div>
                    <Badge
                      variant={meeting.status === 'ready' ? 'success' : 'info'}
                      className="text-xs"
                    >
                      {meeting.status}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
