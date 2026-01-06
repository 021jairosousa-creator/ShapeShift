"use client";

import { useState } from "react";
import { Calculator, TrendingDown, TrendingUp, Target, User, Activity, Utensils, BarChart3, Bell, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type UserProfile = {
  age: number;
  weight: number;
  height: number;
  gender: "male" | "female";
  goal: "lose" | "gain" | "maintain";
  activityLevel: string;
  dietType: string;
  weeklyWorkouts: number;
};

type NutritionPlan = {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  tmb: number;
};

type Meal = {
  name: string;
  foods: { item: string; amount: string; calories: number; protein: number; carbs: number; fats: number }[];
};

export default function BodySmartApp() {
  const [step, setStep] = useState<"welcome" | "assessment" | "dashboard">("welcome");
  const [profile, setProfile] = useState<Partial<UserProfile>>({});
  const [nutritionPlan, setNutritionPlan] = useState<NutritionPlan | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<"free" | "premium" | "pro">("free");

  // Cálculo de TMB (Taxa Metabólica Basal) - Fórmula de Harris-Benedict
  const calculateTMB = (weight: number, height: number, age: number, gender: "male" | "female") => {
    if (gender === "male") {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  };

  // Multiplicador de atividade física
  const getActivityMultiplier = (level: string) => {
    const multipliers: { [key: string]: number } = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };
    return multipliers[level] || 1.2;
  };

  // Calcular plano nutricional
  const calculateNutrition = () => {
    if (!profile.weight || !profile.height || !profile.age || !profile.gender || !profile.activityLevel || !profile.goal) {
      return;
    }

    const tmb = calculateTMB(profile.weight, profile.height, profile.age, profile.gender);
    const activityMultiplier = getActivityMultiplier(profile.activityLevel);
    let calories = tmb * activityMultiplier;

    // Ajustar calorias baseado no objetivo
    if (profile.goal === "lose") {
      calories -= 500; // Déficit calórico
    } else if (profile.goal === "gain") {
      calories += 300; // Superávit calórico
    }

    // Calcular macros
    const protein = profile.weight * 2; // 2g por kg
    const fats = (calories * 0.25) / 9; // 25% das calorias
    const carbs = (calories - (protein * 4) - (fats * 9)) / 4;

    setNutritionPlan({
      calories: Math.round(calories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
      tmb: Math.round(tmb),
    });

    setStep("dashboard");
  };

  // Exemplo de refeições
  const sampleMeals: { [key: string]: Meal[] } = {
    breakfast: [
      {
        name: "Café da Manhã Proteico",
        foods: [
          { item: "Ovos mexidos", amount: "3 unidades", calories: 210, protein: 18, carbs: 2, fats: 15 },
          { item: "Pão integral", amount: "2 fatias", calories: 140, protein: 6, carbs: 24, fats: 2 },
          { item: "Abacate", amount: "1/2 unidade", calories: 120, protein: 1, carbs: 6, fats: 11 },
        ],
      },
      {
        name: "Café da Manhã Energético",
        foods: [
          { item: "Aveia", amount: "50g", calories: 190, protein: 7, carbs: 32, fats: 4 },
          { item: "Banana", amount: "1 unidade", calories: 105, protein: 1, carbs: 27, fats: 0 },
          { item: "Pasta de amendoim", amount: "1 colher", calories: 95, protein: 4, carbs: 3, fats: 8 },
        ],
      },
    ],
    lunch: [
      {
        name: "Almoço Completo",
        foods: [
          { item: "Peito de frango grelhado", amount: "150g", calories: 248, protein: 47, carbs: 0, fats: 5 },
          { item: "Arroz integral", amount: "100g", calories: 123, protein: 3, carbs: 26, fats: 1 },
          { item: "Feijão", amount: "80g", calories: 77, protein: 5, carbs: 14, fats: 0 },
          { item: "Salada verde", amount: "1 prato", calories: 30, protein: 2, carbs: 6, fats: 0 },
        ],
      },
      {
        name: "Almoço Low Carb",
        foods: [
          { item: "Salmão grelhado", amount: "150g", calories: 280, protein: 39, carbs: 0, fats: 13 },
          { item: "Batata doce", amount: "100g", calories: 86, protein: 2, carbs: 20, fats: 0 },
          { item: "Brócolis", amount: "100g", calories: 34, protein: 3, carbs: 7, fats: 0 },
        ],
      },
    ],
    dinner: [
      {
        name: "Jantar Leve",
        foods: [
          { item: "Omelete", amount: "3 ovos", calories: 210, protein: 18, carbs: 2, fats: 15 },
          { item: "Queijo cottage", amount: "50g", calories: 52, protein: 11, carbs: 2, fats: 1 },
          { item: "Tomate cereja", amount: "100g", calories: 18, protein: 1, carbs: 4, fats: 0 },
        ],
      },
    ],
    snack: [
      {
        name: "Lanche Proteico",
        foods: [
          { item: "Iogurte grego", amount: "150g", calories: 100, protein: 17, carbs: 6, fats: 0 },
          { item: "Castanhas", amount: "30g", calories: 196, protein: 6, carbs: 4, fats: 19 },
        ],
      },
    ],
  };

  const [currentMeals, setCurrentMeals] = useState({
    breakfast: 0,
    lunch: 0,
    dinner: 0,
    snack: 0,
  });

  const swapMeal = (mealType: keyof typeof currentMeals) => {
    setCurrentMeals((prev) => ({
      ...prev,
      [mealType]: (prev[mealType] + 1) % sampleMeals[mealType].length,
    }));
  };

  // Tela de boas-vindas
  if (step === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-2xl">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  BodySmart
                </h1>
                <p className="text-sm text-gray-600">Nutrição Inteligente</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">MVP v1.0</Badge>
          </div>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Monte sua dieta personalizada automaticamente
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Perca gordura, ganhe massa muscular ou recomponha seu corpo com um plano alimentar inteligente baseado em suas características
            </p>
            <Button
              size="lg"
              onClick={() => setStep("assessment")}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Começar Avaliação Gratuita
              <Target className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="border-2 hover:border-emerald-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle className="text-xl">Perder Gordura</CardTitle>
                <CardDescription>Déficit calórico inteligente para emagrecimento saudável</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-emerald-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Ganhar Massa</CardTitle>
                <CardDescription>Superávit controlado para hipertrofia limpa</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-emerald-300 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Recomposição</CardTitle>
                <CardDescription>Perca gordura e ganhe músculo simultaneamente</CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Pricing */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">Escolha seu plano</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Free */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Gratuito</CardTitle>
                  <div className="text-3xl font-bold">R$ 0</div>
                  <CardDescription>Para começar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">✓</div>
                    Avaliação básica
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">✓</div>
                    1 dieta fixa
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">✗</div>
                    Sem troca de refeições
                  </div>
                </CardContent>
              </Card>

              {/* Premium */}
              <Card className="border-2 border-emerald-500 relative">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500">Mais Popular</Badge>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Premium <Crown className="w-5 h-5 text-yellow-500" />
                  </CardTitle>
                  <div className="text-3xl font-bold">R$ 19,90</div>
                  <CardDescription>por mês</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">✓</div>
                    Dieta personalizada completa
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">✓</div>
                    Troca ilimitada de refeições
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">✓</div>
                    Ajuste automático de calorias
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">✓</div>
                    Sem anúncios
                  </div>
                </CardContent>
              </Card>

              {/* Pro */}
              <Card className="border-2 border-purple-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    PRO <Crown className="w-5 h-5 text-purple-500" />
                  </CardTitle>
                  <div className="text-3xl font-bold">R$ 29,90</div>
                  <CardDescription>por mês</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white">✓</div>
                    Tudo do Premium +
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white">✓</div>
                    Cardápio semanal
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white">✓</div>
                    Receitas detalhadas
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white">✓</div>
                    Comparação mensal
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tela de avaliação
  if (step === "assessment") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <div className="mb-8">
            <Button variant="ghost" onClick={() => setStep("welcome")}>
              ← Voltar
            </Button>
          </div>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Calculator className="w-6 h-6 text-emerald-600" />
                Avaliação Física
              </CardTitle>
              <CardDescription>Preencha seus dados para calcularmos seu plano nutricional personalizado</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Dados básicos */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Idade</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Ex: 25"
                    value={profile.age || ""}
                    onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Ex: 70"
                    value={profile.weight || ""}
                    onChange={(e) => setProfile({ ...profile, weight: parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="Ex: 175"
                    value={profile.height || ""}
                    onChange={(e) => setProfile({ ...profile, height: parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workouts">Treinos por semana</Label>
                  <Input
                    id="workouts"
                    type="number"
                    placeholder="Ex: 4"
                    value={profile.weeklyWorkouts || ""}
                    onChange={(e) => setProfile({ ...profile, weeklyWorkouts: parseInt(e.target.value) })}
                  />
                </div>
              </div>

              {/* Sexo */}
              <div className="space-y-3">
                <Label>Sexo</Label>
                <RadioGroup value={profile.gender} onValueChange={(value: "male" | "female") => setProfile({ ...profile, gender: value })}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="cursor-pointer">Masculino</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="cursor-pointer">Feminino</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Objetivo */}
              <div className="space-y-3">
                <Label>Objetivo Principal</Label>
                <RadioGroup value={profile.goal} onValueChange={(value: "lose" | "gain" | "maintain") => setProfile({ ...profile, goal: value })}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="lose" id="lose" />
                    <Label htmlFor="lose" className="cursor-pointer">🔥 Perder gordura</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="gain" id="gain" />
                    <Label htmlFor="gain" className="cursor-pointer">💪 Ganhar massa muscular</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="maintain" id="maintain" />
                    <Label htmlFor="maintain" className="cursor-pointer">⚖️ Recomposição corporal</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Nível de atividade */}
              <div className="space-y-3">
                <Label htmlFor="activity">Nível de Atividade Física</Label>
                <Select value={profile.activityLevel} onValueChange={(value) => setProfile({ ...profile, activityLevel: value })}>
                  <SelectTrigger id="activity">
                    <SelectValue placeholder="Selecione seu nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentário (pouco ou nenhum exercício)</SelectItem>
                    <SelectItem value="light">Leve (1-3 dias/semana)</SelectItem>
                    <SelectItem value="moderate">Moderado (3-5 dias/semana)</SelectItem>
                    <SelectItem value="active">Ativo (6-7 dias/semana)</SelectItem>
                    <SelectItem value="veryActive">Muito ativo (2x por dia)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tipo de dieta */}
              <div className="space-y-3">
                <Label htmlFor="diet">Preferência Alimentar</Label>
                <Select value={profile.dietType} onValueChange={(value) => setProfile({ ...profile, dietType: value })}>
                  <SelectTrigger id="diet">
                    <SelectValue placeholder="Selecione o tipo de dieta" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal (sem restrições)</SelectItem>
                    <SelectItem value="lowcarb">Low Carb</SelectItem>
                    <SelectItem value="vegetarian">Vegetariano</SelectItem>
                    <SelectItem value="vegan">Vegano</SelectItem>
                    <SelectItem value="paleo">Paleo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
                size="lg"
                onClick={calculateNutrition}
                disabled={!profile.age || !profile.weight || !profile.height || !profile.gender || !profile.goal || !profile.activityLevel}
              >
                Calcular Meu Plano Nutricional
                <Target className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-2xl">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">BodySmart</h1>
              <p className="text-sm text-gray-600">Seu plano personalizado</p>
            </div>
          </div>
          <Badge className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
            {selectedPlan === "free" ? "Gratuito" : selectedPlan === "premium" ? "Premium" : "PRO"}
          </Badge>
        </div>

        <Tabs defaultValue="plan" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="plan">
              <Utensils className="w-4 h-4 mr-2" />
              Plano Alimentar
            </TabsTrigger>
            <TabsTrigger value="macros">
              <Calculator className="w-4 h-4 mr-2" />
              Macros
            </TabsTrigger>
            <TabsTrigger value="progress">
              <BarChart3 className="w-4 h-4 mr-2" />
              Progresso
            </TabsTrigger>
            <TabsTrigger value="reminders">
              <Bell className="w-4 h-4 mr-2" />
              Lembretes
            </TabsTrigger>
          </TabsList>

          {/* Plano Alimentar */}
          <TabsContent value="plan" className="space-y-6">
            <Card className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-600" />
                  Seu Perfil
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Peso</p>
                  <p className="text-2xl font-bold">{profile.weight} kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Altura</p>
                  <p className="text-2xl font-bold">{profile.height} cm</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Objetivo</p>
                  <p className="text-2xl font-bold">
                    {profile.goal === "lose" ? "🔥 Perder" : profile.goal === "gain" ? "💪 Ganhar" : "⚖️ Manter"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Treinos/semana</p>
                  <p className="text-2xl font-bold">{profile.weeklyWorkouts}x</p>
                </div>
              </CardContent>
            </Card>

            {/* Refeições */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Café da Manhã */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">☀️ Café da Manhã</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => swapMeal("breakfast")}
                      disabled={selectedPlan === "free"}
                    >
                      🔄 Trocar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-semibold text-emerald-700">{sampleMeals.breakfast[currentMeals.breakfast].name}</p>
                  {sampleMeals.breakfast[currentMeals.breakfast].foods.map((food, idx) => (
                    <div key={idx} className="border-l-2 border-emerald-300 pl-3 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{food.item}</span>
                        <span className="text-sm text-gray-600">{food.amount}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex gap-3">
                        <span>{food.calories} kcal</span>
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>G: {food.fats}g</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t">
                    <p className="text-sm font-semibold">
                      Total: {sampleMeals.breakfast[currentMeals.breakfast].foods.reduce((sum, f) => sum + f.calories, 0)} kcal
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Almoço */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">🍽️ Almoço</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => swapMeal("lunch")}
                      disabled={selectedPlan === "free"}
                    >
                      🔄 Trocar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-semibold text-emerald-700">{sampleMeals.lunch[currentMeals.lunch].name}</p>
                  {sampleMeals.lunch[currentMeals.lunch].foods.map((food, idx) => (
                    <div key={idx} className="border-l-2 border-emerald-300 pl-3 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{food.item}</span>
                        <span className="text-sm text-gray-600">{food.amount}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex gap-3">
                        <span>{food.calories} kcal</span>
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>G: {food.fats}g</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t">
                    <p className="text-sm font-semibold">
                      Total: {sampleMeals.lunch[currentMeals.lunch].foods.reduce((sum, f) => sum + f.calories, 0)} kcal
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Jantar */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">🌙 Jantar</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => swapMeal("dinner")}
                      disabled={selectedPlan === "free"}
                    >
                      🔄 Trocar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-semibold text-emerald-700">{sampleMeals.dinner[currentMeals.dinner].name}</p>
                  {sampleMeals.dinner[currentMeals.dinner].foods.map((food, idx) => (
                    <div key={idx} className="border-l-2 border-emerald-300 pl-3 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{food.item}</span>
                        <span className="text-sm text-gray-600">{food.amount}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex gap-3">
                        <span>{food.calories} kcal</span>
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>G: {food.fats}g</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t">
                    <p className="text-sm font-semibold">
                      Total: {sampleMeals.dinner[currentMeals.dinner].foods.reduce((sum, f) => sum + f.calories, 0)} kcal
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Lanche */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">🥤 Lanche</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => swapMeal("snack")}
                      disabled={selectedPlan === "free"}
                    >
                      🔄 Trocar
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-semibold text-emerald-700">{sampleMeals.snack[currentMeals.snack].name}</p>
                  {sampleMeals.snack[currentMeals.snack].foods.map((food, idx) => (
                    <div key={idx} className="border-l-2 border-emerald-300 pl-3 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{food.item}</span>
                        <span className="text-sm text-gray-600">{food.amount}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex gap-3">
                        <span>{food.calories} kcal</span>
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>G: {food.fats}g</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t">
                    <p className="text-sm font-semibold">
                      Total: {sampleMeals.snack[currentMeals.snack].foods.reduce((sum, f) => sum + f.calories, 0)} kcal
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {selectedPlan === "free" && (
              <Card className="border-2 border-yellow-300 bg-yellow-50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <Crown className="w-8 h-8 text-yellow-600" />
                    <div>
                      <p className="font-semibold">Desbloqueie troca ilimitada de refeições</p>
                      <p className="text-sm text-gray-600">Upgrade para Premium e personalize seu cardápio</p>
                    </div>
                    <Button className="ml-auto bg-gradient-to-r from-emerald-500 to-teal-600">
                      Fazer Upgrade
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Macros */}
          <TabsContent value="macros" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-emerald-200">
                <CardHeader>
                  <CardTitle>Cálculos Nutricionais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">TMB (Taxa Metabólica Basal)</span>
                      <span className="text-sm font-bold">{nutritionPlan?.tmb} kcal</span>
                    </div>
                    <p className="text-xs text-gray-600">Calorias que seu corpo queima em repouso</p>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Calorias Diárias</span>
                      <span className="text-sm font-bold text-emerald-600">{nutritionPlan?.calories} kcal</span>
                    </div>
                    <p className="text-xs text-gray-600">Total ajustado para seu objetivo</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200">
                <CardHeader>
                  <CardTitle>Distribuição de Macros</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Proteína</span>
                      <span className="text-sm font-bold">{nutritionPlan?.protein}g</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Carboidrato</span>
                      <span className="text-sm font-bold">{nutritionPlan?.carbs}g</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Gordura</span>
                      <span className="text-sm font-bold">{nutritionPlan?.fats}g</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Modo Objetivo</CardTitle>
                <CardDescription>Ajuste a intensidade do seu plano</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup defaultValue="moderate" className="space-y-3">
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="aggressive-loss" id="aggressive-loss" />
                    <Label htmlFor="aggressive-loss" className="cursor-pointer flex-1">
                      <div className="font-semibold">🔥 Emagrecimento Acelerado</div>
                      <div className="text-xs text-gray-600">Déficit de 700 kcal/dia</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="moderate" id="moderate" />
                    <Label htmlFor="moderate" className="cursor-pointer flex-1">
                      <div className="font-semibold">⚖️ Emagrecimento Saudável</div>
                      <div className="text-xs text-gray-600">Déficit de 500 kcal/dia (recomendado)</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="clean-bulk" id="clean-bulk" />
                    <Label htmlFor="clean-bulk" className="cursor-pointer flex-1">
                      <div className="font-semibold">💪 Hipertrofia Limpa</div>
                      <div className="text-xs text-gray-600">Superávit de 300 kcal/dia</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="aggressive-bulk" id="aggressive-bulk" />
                    <Label htmlFor="aggressive-bulk" className="cursor-pointer flex-1">
                      <div className="font-semibold">💥 Hipertrofia Agressiva</div>
                      <div className="text-xs text-gray-600">Superávit de 500 kcal/dia</div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progresso */}
          <TabsContent value="progress" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Peso Atual</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-emerald-600">{profile.weight} kg</p>
                  <p className="text-sm text-gray-600 mt-2">Meta: {profile.goal === "lose" ? profile.weight! - 5 : profile.weight! + 3} kg</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Dias Seguindo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-blue-600">1</p>
                  <p className="text-sm text-gray-600 mt-2">Continue assim! 🎉</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Progresso</CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={5} className="h-3 mb-2" />
                  <p className="text-sm text-gray-600">5% do objetivo alcançado</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Registro de Peso Semanal</CardTitle>
                <CardDescription>Acompanhe sua evolução ao longo do tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Input type="number" placeholder="Peso atual (kg)" className="max-w-xs" />
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Registrar Peso</Button>
                  </div>
                  <p className="text-sm text-gray-600">Registre seu peso semanalmente para acompanhar o progresso</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Medidas Corporais</CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="chest">Peitoral (cm)</Label>
                  <Input id="chest" type="number" placeholder="Ex: 95" />
                </div>
                <div>
                  <Label htmlFor="waist">Cintura (cm)</Label>
                  <Input id="waist" type="number" placeholder="Ex: 80" />
                </div>
                <div>
                  <Label htmlFor="hip">Quadril (cm)</Label>
                  <Input id="hip" type="number" placeholder="Ex: 95" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lembretes */}
          <TabsContent value="reminders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-emerald-600" />
                  Lembretes Ativos
                </CardTitle>
                <CardDescription>Configure notificações para manter sua rotina</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">💧 Beber Água</p>
                    <p className="text-sm text-gray-600">A cada 2 horas</p>
                  </div>
                  <Button variant="outline" size="sm">Ativar</Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">🍽️ Horário das Refeições</p>
                    <p className="text-sm text-gray-600">Café: 8h | Almoço: 12h | Jantar: 19h</p>
                  </div>
                  <Button variant="outline" size="sm">Ativar</Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">⚖️ Registrar Peso</p>
                    <p className="text-sm text-gray-600">Toda segunda-feira às 7h</p>
                  </div>
                  <Button variant="outline" size="sm">Ativar</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 bg-purple-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Crown className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="font-semibold">Lembretes Personalizados</p>
                    <p className="text-sm text-gray-600">Disponível no plano PRO</p>
                  </div>
                  <Button className="ml-auto bg-gradient-to-r from-purple-500 to-purple-600">
                    Fazer Upgrade
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
