'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Save } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<Record<string, any>>({});

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    const { data } = await supabase.from('site_settings').select('*');
    if (data) {
      const settingsObj: Record<string, any> = {};
      data.forEach((item) => {
        settingsObj[item.key] = {
          value_en: item.value_en,
          value_ar: item.value_ar,
        };
      });
      setSettings(settingsObj);
    }
  }

  async function handleSave() {
    setLoading(true);
    try {
      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value_en: value.value_en,
        value_ar: value.value_ar,
      }));

      for (const update of updates) {
        await supabase
          .from('site_settings')
          .update({ value_en: update.value_en, value_ar: update.value_ar })
          .eq('key', update.key);
      }

      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  }

  const updateSetting = (key: string, field: 'value_en' | 'value_ar', value: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const settingFields = [
    { key: 'company_name', label: 'Company Name', type: 'text' },
    { key: 'tagline_en', label: 'Tagline', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'address_en', label: 'Address', type: 'text' },
    { key: 'whatsapp', label: 'WhatsApp Number', type: 'text' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Site Settings</h1>
        <p className="text-muted-foreground">Manage your website global settings</p>
      </div>

      <div className="max-w-4xl space-y-6">
        {settingFields.map((field) => (
          <Card key={field.key}>
            <CardHeader>
              <CardTitle>{field.label}</CardTitle>
              <CardDescription>Update {field.label.toLowerCase()} in both languages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">English</label>
                <Input
                  value={settings[field.key]?.value_en || ''}
                  onChange={(e) => updateSetting(field.key, 'value_en', e.target.value)}
                  placeholder={`Enter ${field.label} in English`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Arabic</label>
                <Input
                  value={settings[field.key]?.value_ar || ''}
                  onChange={(e) => updateSetting(field.key, 'value_ar', e.target.value)}
                  placeholder={`Enter ${field.label} in Arabic`}
                  dir="rtl"
                />
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={loading} size="lg">
            <Save className="mr-2 h-4 w-4" />
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
