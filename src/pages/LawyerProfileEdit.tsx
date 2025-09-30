import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const SPECIALIZATIONS = [
  "Наказателно право",
  "Семейно право",
  "Трудово право",
  "Административно право",
  "Търговско право",
  "Гражданско право",
  "Имотно право",
  "Данъчно право",
];

const REGIONS = [
  "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора",
  "Плевен", "Сливен", "Добрич", "Шумен", "Перник", "Хасково",
  "Ямбол", "Пазарджик", "Благоевград", "Велико Търново",
];

export default function LawyerProfileEdit() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const [profile, setProfile] = useState({
    full_name: "",
    phone: "",
    email: "",
    avatar_url: "",
  });
  const [details, setDetails] = useState({
    bio: "",
    specializations: [] as string[],
    regions: [] as string[],
    experience_years: 0,
    consultation_fee: 0,
    education: "",
    languages: ["Български"],
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth");
        return;
      }

      setUserId(user.id);

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileData) {
        setProfile({
          full_name: profileData.full_name || "",
          phone: profileData.phone || "",
          email: profileData.email || "",
          avatar_url: profileData.avatar_url || "",
        });
      }

      const { data: detailsData } = await supabase
        .from("lawyer_details")
        .select("*")
        .eq("profile_id", user.id)
        .maybeSingle();

      if (detailsData) {
        setDetails({
          bio: detailsData.bio || "",
          specializations: detailsData.specializations || [],
          regions: detailsData.regions || [],
          experience_years: detailsData.experience_years || 0,
          consultation_fee: detailsData.consultation_fee || 0,
          education: detailsData.education || "",
          languages: detailsData.languages || ["Български"],
        });
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "Грешка",
        description: "Файлът трябва да е под 2MB",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      // Delete old avatar if exists
      if (profile.avatar_url) {
        const oldPath = profile.avatar_url.split('/').pop();
        if (oldPath) {
          await supabase.storage.from('avatars').remove([`${userId}/${oldPath}`]);
        }
      }

      // Upload new avatar
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // Update profile with new avatar URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: data.publicUrl })
        .eq('id', userId);

      if (updateError) throw updateError;

      setProfile({ ...profile, avatar_url: data.publicUrl });

      toast({
        title: "Успешно",
        description: "Снимката е качена",
      });
    } catch (error) {
      console.error('Error uploading avatar:', error);
      toast({
        title: "Грешка",
        description: "Неуспешно качване на снимка",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveAvatar = async () => {
    if (!profile.avatar_url) return;

    try {
      const path = profile.avatar_url.split('/').pop();
      if (path) {
        await supabase.storage.from('avatars').remove([`${userId}/${path}`]);
      }

      await supabase
        .from('profiles')
        .update({ avatar_url: null })
        .eq('id', userId);

      setProfile({ ...profile, avatar_url: "" });

      toast({
        title: "Успешно",
        description: "Снимката е премахната",
      });
    } catch (error) {
      console.error('Error removing avatar:', error);
      toast({
        title: "Грешка",
        description: "Неуспешно премахване на снимка",
        variant: "destructive",
      });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Update profile
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: profile.full_name,
          phone: profile.phone,
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      // Update or insert lawyer details
      const { error: detailsError } = await supabase
        .from("lawyer_details")
        .upsert({
          profile_id: user.id,
          ...details,
        });

      if (detailsError) throw detailsError;

      toast({
        title: "Успешно запазено",
        description: "Профилът ви беше обновен",
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Error saving:", error);
      toast({
        title: "Грешка",
        description: "Неуспешно запазване на профила",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleSpecialization = (spec: string) => {
    setDetails(prev => ({
      ...prev,
      specializations: prev.specializations.includes(spec)
        ? prev.specializations.filter(s => s !== spec)
        : [...prev.specializations, spec]
    }));
  };

  const toggleRegion = (region: string) => {
    setDetails(prev => ({
      ...prev,
      regions: prev.regions.includes(region)
        ? prev.regions.filter(r => r !== region)
        : [...prev.regions, region]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container max-w-5xl">
        <Card className="card-premium">
          <CardHeader>
            <CardTitle className="text-3xl font-display">Редактирай професионален профил</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Avatar Upload */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Снимка на профил</Label>
              <div className="flex items-center gap-6">
                <Avatar className="w-32 h-32 ring-4 ring-primary/10">
                  <AvatarImage src={profile.avatar_url} />
                  <AvatarFallback className="text-3xl bg-primary/10 text-primary">
                    {profile.full_name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      disabled={uploading}
                      onClick={() => document.getElementById('avatar-upload')?.click()}
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Качване...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          Качи снимка
                        </>
                      )}
                    </Button>
                    {profile.avatar_url && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleRemoveAvatar}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarUpload}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    JPG, PNG или WEBP. Максимум 2MB.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="full_name" className="text-base">Пълно име *</Label>
                  <Input
                    id="full_name"
                    required
                    value={profile.full_name}
                    onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                    className="h-12 mt-2"
                    placeholder="Иван Петров"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-base">Телефон *</Label>
                  <Input
                    id="phone"
                    required
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="h-12 mt-2"
                    placeholder="+359 888 888 888"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-base">Имейл</Label>
                <Input id="email" value={profile.email} disabled className="h-12 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">Имейлът не може да се променя</p>
              </div>

              <div>
                <Label htmlFor="bio" className="text-base">Професионална биография *</Label>
                <Textarea
                  id="bio"
                  required
                  value={details.bio}
                  onChange={(e) => setDetails({ ...details, bio: e.target.value })}
                  rows={5}
                  className="mt-2"
                  placeholder="Разкажете за вашия опит, специализации и подход към работа с клиенти..."
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Минимум 100 символа. Бъдете конкретни и професионални.
                </p>
              </div>

              <div>
                <Label className="text-base">Специализации *</Label>
                <p className="text-xs text-muted-foreground mb-3">Изберете поне една специализация</p>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {SPECIALIZATIONS.map(spec => (
                    <label key={spec} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border hover:bg-accent transition-colors">
                      <input
                        type="checkbox"
                        checked={details.specializations.includes(spec)}
                        onChange={() => toggleSpecialization(spec)}
                        className="rounded border-input w-4 h-4"
                      />
                      <span className="text-sm font-medium">{spec}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base">Региони на практика *</Label>
                <p className="text-xs text-muted-foreground mb-3">Изберете регионите, в които практикувате</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {REGIONS.map(region => (
                    <label key={region} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border hover:bg-accent transition-colors">
                      <input
                        type="checkbox"
                        checked={details.regions.includes(region)}
                        onChange={() => toggleRegion(region)}
                        className="rounded border-input w-4 h-4"
                      />
                      <span className="text-sm font-medium">{region}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="experience" className="text-base">Години опит *</Label>
                  <Input
                    id="experience"
                    type="number"
                    min="0"
                    required
                    value={details.experience_years}
                    onChange={(e) => setDetails({ ...details, experience_years: parseInt(e.target.value) || 0 })}
                    className="h-12 mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="fee" className="text-base">Цена на консултация (лв) *</Label>
                  <Input
                    id="fee"
                    type="number"
                    min="50"
                    step="10"
                    required
                    placeholder="Напр. 150"
                    value={details.consultation_fee || ''}
                    onChange={(e) => setDetails({ ...details, consultation_fee: parseFloat(e.target.value) || 0 })}
                    className="h-12 mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Препоръчителен диапазон: 50-300 лв
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="education" className="text-base">Образование и квалификации</Label>
                <Textarea
                  id="education"
                  value={details.education}
                  onChange={(e) => setDetails({ ...details, education: e.target.value })}
                  rows={4}
                  className="mt-2"
                  placeholder="Университет, степен, допълнителни квалификации..."
                />
              </div>

              <div>
                <Label htmlFor="languages" className="text-base">Езици</Label>
                <Input
                  id="languages"
                  value={details.languages.join(", ")}
                  onChange={(e) => setDetails({ ...details, languages: e.target.value.split(",").map(l => l.trim()) })}
                  className="h-12 mt-2"
                  placeholder="Български, Английски, Немски"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Разделете езиците със запетая
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1 h-12 text-base">
                {saving && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                Запази промените
              </Button>
              <Button variant="outline" onClick={() => navigate("/dashboard")} className="h-12 px-8">
                Откажи
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}