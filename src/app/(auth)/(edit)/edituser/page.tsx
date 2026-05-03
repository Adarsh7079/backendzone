"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Save, 
  Plus,
  Trash2,
  User,
  Phone,
  Loader2,
  Code2,
  Globe,
  Briefcase,
  GraduationCap
} from "lucide-react";
import toast from "react-hot-toast";

// Shadcn UI Imports
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useUserProfile } from "@/hooks/get-profile";

interface WorkExperience {
  company: string;
  role: string;
  period: string;
  isCurrent: boolean;
}

interface CodingProfile {
  name: string;
  username: string;
  url: string;
}

interface Project {
  title: string;
  url: string;
  description: string[];
}

interface Skill {
  name: string;
  icon?: string;
  color?: string;
}

const EditProfilePage = () => {
  const router = useRouter();
  const { data: userData, loading: profileLoading, refetch } = useUserProfile();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    work: [] as WorkExperience[],
    codingProfiles: [] as CodingProfile[],
    projects: [] as Project[],
    skills: [] as Skill[],
  });

  // Initialize form with user data
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        phone: userData.phone?.toString() || "",
        work: userData.work || [],
        codingProfiles: userData.codingProfiles || [],
        projects: userData.projects || [],
        skills: userData.skills || [],
      });
    }
  }, [userData]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!profileLoading && !userData) {
      router.push("/login");
    }
  }, [userData, profileLoading, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: string) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Work Experience Handlers
  const addWorkExperience = () => {
    setFormData((prev) => ({
      ...prev,
      work: [...prev.work, { company: "", role: "", period: "", isCurrent: false }],
    }));
  };

  const updateWorkExperience = (index: number, field: keyof WorkExperience, value: any) => {
    setFormData((prev) => ({
      ...prev,
      work: prev.work.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const removeWorkExperience = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      work: prev.work.filter((_, i) => i !== index),
    }));
  };

  // Coding Profile Handlers
  const addCodingProfile = () => {
    setFormData((prev) => ({
      ...prev,
      codingProfiles: [...prev.codingProfiles, { name: "", username: "", url: "" }],
    }));
  };

  const updateCodingProfile = (index: number, field: keyof CodingProfile, value: string) => {
    setFormData((prev) => ({
      ...prev,
      codingProfiles: prev.codingProfiles.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const removeCodingProfile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      codingProfiles: prev.codingProfiles.filter((_, i) => i !== index),
    }));
  };

  // Project Handlers
  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", url: "", description: [""] }],
    }));
  };

  const updateProject = (index: number, field: "title" | "url", value: string) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const addProjectDescription = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) =>
        i === index ? { ...item, description: [...item.description, ""] } : item
      ),
    }));
  };

  const updateProjectDescription = (projectIndex: number, descIndex: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) =>
        i === projectIndex
          ? { ...item, description: item.description.map((desc, j) => (j === descIndex ? value : desc)) }
          : item
      ),
    }));
  };

  const removeProjectDescription = (projectIndex: number, descIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) =>
        i === projectIndex
          ? { ...item, description: item.description.filter((_, j) => j !== descIndex) }
          : item
      ),
    }));
  };

  const removeProject = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  // Skill Handlers
  const addSkill = () => {
    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, { name: "", icon: "", color: "" }],
    }));
  };

  const updateSkill = (index: number, field: keyof Skill, value: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const removeSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/users/me/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone ? parseInt(formData.phone) : undefined,
          work: formData.work,
          codingProfiles: formData.codingProfiles,
          projects: formData.projects,
          skills: formData.skills,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update profile");
      }

      toast.success("Profile updated successfully!");
      
      // Refetch user data to update global state
      await refetch();
      
      // Redirect back to profile
      router.push("/me");
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast.error(error.message || "Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (profileLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-orange-500"></div>
      </div>
    );
  }

  if (!userData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 pb-10 flex flex-col items-center">
        
      {/* Top Navigation */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-xl font-bold tracking-tight">Edit Profile</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-4xl space-y-6">
        
        {/* General Information Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <User size={16} /> General Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-2">
              <Label className="ml-1 text-xs">Full Name</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => handleInputChange(e, "name")}
                placeholder="Enter your full name"
                className="rounded-xl" 
              />
            </div>
            <div className="grid gap-2">
              <Label className="ml-1 text-xs">Email</Label>
              <Input 
                value={userData.email} 
                disabled
                className="rounded-xl opacity-50 cursor-not-allowed" 
              />
              <p className="text-xs text-zinc-500">Email cannot be changed</p>
            </div>
            <div className="grid gap-2">
              <Label className="ml-1 text-xs">Phone Number</Label>
              <Input 
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange(e, "phone")}
                placeholder="Enter your phone number"
                className="rounded-xl" 
              />
            </div>
          </CardContent>
        </Card>

        {/* Work Experience Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5 flex justify-between items-center">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Briefcase size={16} /> Work Experience
            </CardTitle>
            <Button type="button" onClick={addWorkExperience} size="sm" className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white">
              <Plus size={14} className="mr-1" /> Add
            </Button>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {formData.work.map((work, index) => (
              <div key={index} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 space-y-3">
                <Input 
                  placeholder="Company Name" 
                  value={work.company}
                  onChange={(e) => updateWorkExperience(index, "company", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Input 
                  placeholder="Role" 
                  value={work.role}
                  onChange={(e) => updateWorkExperience(index, "role", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Input 
                  placeholder="Period (e.g., 2023 - 2024)" 
                  value={work.period}
                  onChange={(e) => updateWorkExperience(index, "period", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <label className="flex items-center gap-2 text-sm">
                  <input 
                    type="checkbox" 
                    checked={work.isCurrent}
                    onChange={(e) => updateWorkExperience(index, "isCurrent", e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  Currently working here
                </label>
                <Button 
                  type="button"
                  onClick={() => removeWorkExperience(index)}
                  size="sm"
                  variant="destructive"
                  className="w-full rounded-lg"
                >
                  <Trash2 size={14} className="mr-1" /> Remove
                </Button>
              </div>
            ))}
            {formData.work.length === 0 && (
              <p className="text-center text-zinc-500 py-4">No work experience added yet</p>
            )}
          </CardContent>
        </Card>

        {/* Coding Profiles Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5 flex justify-between items-center">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Code2 size={16} /> Coding Profiles
            </CardTitle>
            <Button type="button" onClick={addCodingProfile} size="sm" className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white">
              <Plus size={14} className="mr-1" /> Add
            </Button>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {formData.codingProfiles.map((profile, index) => (
              <div key={index} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 space-y-3">
                <Input 
                  placeholder="Platform Name (e.g., LeetCode)" 
                  value={profile.name}
                  onChange={(e) => updateCodingProfile(index, "name", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Input 
                  placeholder="Username" 
                  value={profile.username}
                  onChange={(e) => updateCodingProfile(index, "username", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Input 
                  placeholder="Profile URL" 
                  value={profile.url}
                  onChange={(e) => updateCodingProfile(index, "url", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Button 
                  type="button"
                  onClick={() => removeCodingProfile(index)}
                  size="sm"
                  variant="destructive"
                  className="w-full rounded-lg"
                >
                  <Trash2 size={14} className="mr-1" /> Remove
                </Button>
              </div>
            ))}
            {formData.codingProfiles.length === 0 && (
              <p className="text-center text-zinc-500 py-4">No coding profiles added yet</p>
            )}
          </CardContent>
        </Card>

        {/* Technical Skills Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5 flex justify-between items-center">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Code2 size={16} /> Technical Skills
            </CardTitle>
            <Button type="button" onClick={addSkill} size="sm" className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white">
              <Plus size={14} className="mr-1" /> Add
            </Button>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {formData.skills.map((skill, index) => (
              <div key={index} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 space-y-3">
                <Input 
                  placeholder="Skill Name (e.g., React, TypeScript)" 
                  value={skill.name}
                  onChange={(e) => updateSkill(index, "name", e.target.value)}
                  className="bg-white dark:bg-zinc-950 font-semibold" 
                />
                <Input 
                  placeholder="Icon (optional, e.g., 💻)" 
                  value={skill.icon || ""}
                  onChange={(e) => updateSkill(index, "icon", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Input 
                  placeholder="Color Class (optional, e.g., text-blue-500)" 
                  value={skill.color || ""}
                  onChange={(e) => updateSkill(index, "color", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                <Button 
                  type="button"
                  onClick={() => removeSkill(index)}
                  size="sm"
                  variant="destructive"
                  className="w-full rounded-lg"
                >
                  <Trash2 size={14} className="mr-1" /> Remove
                </Button>
              </div>
            ))}
            {formData.skills.length === 0 && (
              <p className="text-center text-zinc-500 py-4">No skills added yet</p>
            )}
          </CardContent>
        </Card>

        {/* Projects Card */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 dark:bg-white/5 flex justify-between items-center">
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Globe size={16} /> Projects
            </CardTitle>
            <Button type="button" onClick={addProject} size="sm" className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white">
              <Plus size={14} className="mr-1" /> Add
            </Button>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {formData.projects.map((project, projectIndex) => (
              <div key={projectIndex} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 space-y-3">
                <Input 
                  placeholder="Project Title" 
                  value={project.title}
                  onChange={(e) => updateProject(projectIndex, "title", e.target.value)}
                  className="bg-white dark:bg-zinc-950 font-semibold" 
                />
                <Input 
                  placeholder="Project URL" 
                  value={project.url}
                  onChange={(e) => updateProject(projectIndex, "url", e.target.value)}
                  className="bg-white dark:bg-zinc-950" 
                />
                
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Description Points</Label>
                  {project.description.map((desc, descIndex) => (
                    <div key={descIndex} className="flex gap-2">
                      <textarea 
                        placeholder="Add a feature or detail"
                        value={desc}
                        onChange={(e) => updateProjectDescription(projectIndex, descIndex, e.target.value)}
                        className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/5 text-sm resize-none"
                        rows={2}
                      />
                      <Button
                        type="button"
                        onClick={() => removeProjectDescription(projectIndex, descIndex)}
                        size="sm"
                        variant="ghost"
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    onClick={() => addProjectDescription(projectIndex)}
                    size="sm"
                    variant="outline"
                    className="w-full rounded-lg"
                  >
                    <Plus size={14} className="mr-1" /> Add Point
                  </Button>
                </div>

                <Button 
                  type="button"
                  onClick={() => removeProject(projectIndex)}
                  size="sm"
                  variant="destructive"
                  className="w-full rounded-lg"
                >
                  <Trash2 size={14} className="mr-1" /> Remove Project
                </Button>
              </div>
            ))}
            {formData.projects.length === 0 && (
              <p className="text-center text-zinc-500 py-4">No projects added yet</p>
            )}
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
          <CardFooter className="p-6 flex gap-3">
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-xl bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save All Changes
                </>
              )}
            </Button>
            <Button 
              type="button"
              onClick={() => router.back()} 
              variant="secondary"
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
          </CardFooter>
        </Card>

      </form>
    </div>
  );
};

export default EditProfilePage;