'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Eye, Mail, Phone, Building, MapPin, MessageSquare, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    loadLeads();
  }, []);

  async function loadLeads() {
    const { data } = await supabase
      .from('leads')
      .select('*, product_categories(name_en), products(title_en)')
      .order('created_at', { ascending: false });
    if (data) setLeads(data);
  }

  function openLead(lead: any) {
    setSelectedLead(lead);
    setDialogOpen(true);
  }

  async function updateLeadStatus(status: string) {
    if (!selectedLead) return;

    try {
      const { error } = await supabase
        .from('leads')
        .update({ status })
        .eq('id', selectedLead.id);

      if (error) throw error;

      toast.success('Status updated successfully!');
      setSelectedLead({ ...selectedLead, status });
      loadLeads();
    } catch (error: any) {
      toast.error('Failed to update status');
    }
  }

  async function updateNotes(notes: string) {
    if (!selectedLead) return;

    try {
      const { error } = await supabase
        .from('leads')
        .update({ notes })
        .eq('id', selectedLead.id);

      if (error) throw error;

      toast.success('Notes updated successfully!');
      setSelectedLead({ ...selectedLead, notes });
      loadLeads();
    } catch (error: any) {
      toast.error('Failed to update notes');
    }
  }

  const filteredLeads = filterStatus === 'all'
    ? leads
    : leads.filter(lead => lead.status === filterStatus);

  const statusColors = {
    new: 'default',
    in_progress: 'secondary',
    closed: 'outline',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Leads & Requests</h1>
          <p className="text-muted-foreground">Manage contact forms and quote requests</p>
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Leads</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {filteredLeads.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No leads found</p>
            </CardContent>
          </Card>
        ) : (
          filteredLeads.map((lead) => (
            <Card key={lead.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold">{lead.name}</h3>
                      <Badge variant={statusColors[lead.status as keyof typeof statusColors] as any}>
                        {lead.status}
                      </Badge>
                      <Badge variant={lead.type === 'quote' ? 'default' : 'secondary'}>
                        {lead.type}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span>{lead.email}</span>
                      </div>
                      {lead.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>{lead.phone}</span>
                        </div>
                      )}
                      {lead.company && (
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          <span>{lead.company}</span>
                        </div>
                      )}
                      {lead.city && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{lead.city}</span>
                        </div>
                      )}
                    </div>

                    {lead.type === 'quote' && (lead.product_categories || lead.products) && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>
                          {lead.product_categories?.name_en}
                          {lead.products && ` - ${lead.products.title_en}`}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{format(new Date(lead.created_at), 'MMM dd, yyyy HH:mm')}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openLead(lead)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select
                  value={selectedLead.status}
                  onValueChange={updateLeadStatus}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <p className="text-sm">{selectedLead.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <p className="text-sm">{selectedLead.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <p className="text-sm">{selectedLead.phone || '-'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Company</label>
                  <p className="text-sm">{selectedLead.company || '-'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">City</label>
                  <p className="text-sm">{selectedLead.city || '-'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <p className="text-sm capitalize">{selectedLead.type}</p>
                </div>
              </div>

              {selectedLead.type === 'quote' && (
                <>
                  {selectedLead.product_categories && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Category</label>
                      <p className="text-sm">{selectedLead.product_categories.name_en}</p>
                    </div>
                  )}
                  {selectedLead.products && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Product</label>
                      <p className="text-sm">{selectedLead.products.title_en}</p>
                    </div>
                  )}
                  {selectedLead.quantity_scope && (
                    <div>
                      <label className="block text-sm font-medium mb-1">Quantity/Scope</label>
                      <p className="text-sm">{selectedLead.quantity_scope}</p>
                    </div>
                  )}
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <p className="text-sm whitespace-pre-line bg-muted p-3 rounded">
                  {selectedLead.message}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Internal Notes</label>
                <Textarea
                  value={selectedLead.notes || ''}
                  onChange={(e) => setSelectedLead({ ...selectedLead, notes: e.target.value })}
                  rows={4}
                  placeholder="Add internal notes..."
                />
                <Button
                  onClick={() => updateNotes(selectedLead.notes)}
                  className="mt-2"
                  size="sm"
                >
                  Save Notes
                </Button>
              </div>

              <div className="text-xs text-muted-foreground">
                Received: {format(new Date(selectedLead.created_at), 'MMMM dd, yyyy HH:mm')}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
