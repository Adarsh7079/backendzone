"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Briefcase, 
  Code2, 
  Globe, 
  X,
  User,
  Mail,
  Phone
} from "lucide-react";

// Shadcn UI Imports (Assuming these are set up in your project)
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

const EditProfilePage = () => {
  const router = useRouter();

  const [general, setGeneral] = useState({ name: "Adarsh Kumar", email: "adarsh@example.com", phone: "+91 8271000000" });
  const [skills, setSkills] = useState(["React", "Next.js", "TypeScript", "Tailwind"]);
  
  // Handlers for sectional saving
  const onSaveSection = (sectionName: string) => {
    console.log(`Saving ${sectionName} section...`);
    // Trigger your toast notification here
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 pb-10 flex flex-col items-center">
        
      {/* Top Navigation */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-xl font-bold tracking-tight">Profile Settings</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="w-full max-w-2xl space-y-6">
        
        {/* 1. General Information Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <User size={16} /> General Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-2">
              <Label className="ml-1 text-xs">Full Name</Label>
              <Input value={general.name} onChange={(e) => setGeneral({...general, name: e.target.value})} className="rounded-xl" />
            </div>
            <div className="grid gap-2">
              <Label className="ml-1 text-xs">Email</Label>
              <Input value={general.email} onChange={(e) => setGeneral({...general, email: e.target.value})} className="rounded-xl" />
            </div>
          </CardContent>
          <CardFooter className="border-t border-zinc-100 dark:border-white/5 pt-4">
            <Button onClick={() => onSaveSection('General')} className="w-full rounded-xl bg-blue-600 hover:bg-blue-700">
              <Save size={16} className="mr-2" /> Save Changes
            </Button>
          </CardFooter>
        </Card>

        {/* 2. Skills Section Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Code2 size={16} /> Tech Stack
              </CardTitle>
              <Button variant="outline" size="sm" className="rounded-full h-8 text-[10px]">
                <Plus size={14} className="mr-1" /> ADD
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <Badge key={i} variant="secondary" className="px-3 py-1 rounded-lg flex items-center gap-2">
                  {skill}
                  <X size={12} className="cursor-pointer hover:text-red-500" />
                </Badge>
              ))}
            </div>
          </CardContent>
          <CardFooter className="border-t border-zinc-100 dark:border-white/5 pt-4">
            <Button onClick={() => onSaveSection('Skills')} variant="secondary" className="w-full rounded-xl">
              <Save size={16} className="mr-2" /> Update Skills
            </Button>
          </CardFooter>
        </Card>

        {/* 3. Work Experience Section */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Briefcase size={16} /> Work Experience
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
             <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 space-y-3">
                <Input placeholder="Company Name" defaultValue="Hashedin by Deloitte" className="bg-white dark:bg-zinc-950" />
                <Input placeholder="Role" defaultValue="Frontend Developer" className="bg-white dark:bg-zinc-950" />
             </div>
          </CardContent>
          <CardFooter className="border-t border-zinc-100 dark:border-white/5 pt-4">
            <Button onClick={() => onSaveSection('Work')} className="w-full rounded-xl">
              <Save size={16} className="mr-2" /> Save Experience
            </Button>
          </CardFooter>
        </Card>

        {/* 4. Projects Section */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Globe size={16} /> Projects
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
             <div className="p-4 rounded-2xl border-dashed border-2 border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center text-zinc-400 py-8">
                <Plus size={24} className="mb-2" />
                <p className="text-xs font-medium">Add a new project showcase</p>
             </div>
          </CardContent>
          <CardFooter className="border-t border-zinc-100 dark:border-white/5 pt-4">
            <Button onClick={() => onSaveSection('Projects')} className="w-full rounded-xl bg-orange-500 hover:bg-orange-600">
              <Save size={16} className="mr-2" /> Save Projects
            </Button>
          </CardFooter>
        </Card>

      </div>
    </div>
  );
};

export default EditProfilePage;