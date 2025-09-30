import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Scale } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { z } from "zod";
import { useSecureForm } from "@/hooks/useSecureForm";

// Security: Input validation schemas
const emailSchema = z.string()
  .trim()
  .email({ message: "Невалиден имейл адрес" })
  .max(255, { message: "Имейлът трябва да е по-малко от 255 символа" });

const passwordSchema = z.string()
  .min(8, { message: "Паролата трябва да е поне 8 символа" })
  .max(72, { message: "Паролата трябва да е до 72 символа" })
  .regex(/[A-Z]/, { message: "Паролата трябва да съдържа поне една главна буква" })
  .regex(/[a-z]/, { message: "Паролата трябва да съдържа поне една малка буква" })
  .regex(/[0-9]/, { message: "Паролата трябва да съдържа поне една цифра" });

const fullNameSchema = z.string()
  .trim()
  .min(2, { message: "Името трябва да е поне 2 символа" })
  .max(100, { message: "Името трябва да е до 100 символа" })
  .regex(/^[а-яА-Яa-zA-Z\s-]+$/, { message: "Името може да съдържа само букви, интервали и тирета" });

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { handleSubmit: handleSecureSubmit, isSubmitting } = useSecureForm('auth-form');
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  
  const defaultTab = searchParams.get("type") === "signup" ? "signup" : "login";
  const defaultUserType = searchParams.get("userType") || "client";
  const [userType, setUserType] = useState<"lawyer" | "client">(defaultUserType as "lawyer" | "client");

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        navigate('/dashboard');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Security: Use rate-limited form submission
    const result = await handleSecureSubmit(async () => {
      setLoading(true);

      try {
        // Security: Validate inputs before sending to server
        const validatedEmail = emailSchema.parse(email);
        const validatedPassword = z.string().min(1).parse(password);

        const { error } = await supabase.auth.signInWithPassword({
          email: validatedEmail,
          password: validatedPassword,
        });

        if (error) {
          // Security: Don't expose detailed auth errors
          if (error.message.includes("Invalid login credentials")) {
            throw new Error("Невалидни данни за вход");
          }
          throw error;
        }

        toast({
          title: "Успешен вход",
          description: "Добре дошли обратно!",
        });
      } catch (error: any) {
        if (error instanceof z.ZodError) {
          toast({
            title: "Грешка при валидация",
            description: error.errors[0].message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Грешка при вход",
            description: error.message,
            variant: "destructive",
          });
        }
        throw error;
      } finally {
        setLoading(false);
      }
    });

    if (!result.success) {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Security: Validate all inputs before sending to server
      const validatedEmail = emailSchema.parse(email);
      const validatedPassword = passwordSchema.parse(password);
      const validatedFullName = fullNameSchema.parse(fullName);

      const { error } = await supabase.auth.signUp({
        email: validatedEmail,
        password: validatedPassword,
        options: {
          data: {
            full_name: validatedFullName,
            user_type: userType,
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        // Security: Don't expose detailed auth errors
        if (error.message.includes("already registered")) {
          throw new Error("Този имейл вече е регистриран");
        }
        throw error;
      }

      toast({
        title: "Успешна регистрация",
        description: "Вашият акаунт е създаден успешно!",
      });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Грешка при валидация",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Грешка при регистрация",
          description: error.message,
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <Scale className="h-8 w-8 text-primary" />
          <span className="font-bold text-2xl">ЮристБГ</span>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Добре дошли</CardTitle>
            <CardDescription>
              Влезте или създайте нов акаунт
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={defaultTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Вход</TabsTrigger>
                <TabsTrigger value="signup">Регистрация</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Имейл</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Парола</Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading || isSubmitting}>
                    {loading || isSubmitting ? "Зареждане..." : "Вход"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Тип акаунт</Label>
                    <Tabs value={userType} onValueChange={(v) => setUserType(v as "lawyer" | "client")}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="client">Клиент</TabsTrigger>
                        <TabsTrigger value="lawyer">Адвокат</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Пълно име</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Иван Иванов"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Имейл</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Парола</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      placeholder="Мин. 8 символа, главна буква, малка буква, цифра"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={loading || isSubmitting}>
                    {loading || isSubmitting ? "Зареждане..." : "Регистрация"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
