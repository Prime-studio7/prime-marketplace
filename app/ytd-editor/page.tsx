"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image, Download, Save, Upload, Palette, Eye, Code, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export default function YTDEditorPage() {
  const [selectedTexture, setSelectedTexture] = useState<string | null>(null);
  const [textureName, setTextureName] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const textures = [
    { id: "1", name: "police_car_1", preview: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=200&q=80" },
    { id: "2", name: "ambulance_1", preview: "https://images.unsplash.com/photo-1617164431720-9e7ca699e4b1?w=200&q=80" },
    { id: "3", name: "firetruck_1", preview: "https://images.unsplash.com/photo-1558913755-892582e123e0?w=200&q=80" },
    { id: "4", name: "police_heli", preview: "https://images.unsplash.com/photo-1530366418487-71964e67142c?w=200&q=80" },
  ];

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">YTD Texture Editor</h1>
              <p className="text-gray-400">Edit and manage texture dictionaries for your FiveM resources.</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => {}}>
                <Upload className="h-4 w-4 mr-2" /> Import YTD
              </Button>
              <Button variant="premium" onClick={() => {}}>
                <Save className="h-4 w-4 mr-2" /> Export YTD
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Texture Library */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-dark-800">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Texture Library</h3>
                  <Input placeholder="Search textures..." className="w-48" />
                </div>

                <div className="space-y-3">
                  {textures.map((tex) => (
                    <div
                      key={tex.id}
                      onClick={() => setSelectedTexture(tex.id)}
                      className={cn(
                        "flex items-center gap-4 p-3 rounded-lg border transition-all cursor-pointer",
                        selectedTexture === tex.id
                          ? "border-accent-500 bg-accent-500/10"
                          : "border-white/10 hover:border-white/20 hover:bg-white/5"
                      )}
                    >
                      <div className="w-16 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={tex.preview} alt={tex.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm text-white font-medium">{tex.name}</span>
                      <Eye className="h-4 w-4 text-gray-500 ml-auto" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Texture Editor */}
            <div className="lg:col-span-8">
              <div className="p-8 rounded-2xl border border-white/10 bg-dark-800 h-full">
                {selectedTexture ? (
                  <>
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h2 className="text-xl font-semibold text-white mb-1">
                          {isEditing ? textureName : textures.find((t) => t.id === selectedTexture)?.name}
                        </h2>
                        <p className="text-xs text-gray-500">Texture Dictionary • 1024x1024</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditing(!isEditing)}
                        >
                          {isEditing ? "Done" : <><EditIcon className="h-4 w-4" /> Edit Name</>}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" /> Download
                        </Button>
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Texture Name</Label>
                          <Input
                            value={textureName}
                            onChange={(e) => setTextureName(e.target.value)}
                            defaultValue={textures.find((t) => t.id === selectedTexture)?.name}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Replacement Image</Label>
                          <div className="flex items-center gap-4">
                            <div className="w-32 h-32 rounded-lg border border-white/20 bg-dark-900 flex items-center justify-center overflow-hidden">
                              <Image className="w-full h-full object-cover" />
                            </div>
                            <Button variant="outline" size="sm">
                              <Upload className="h-4 w-4 mr-2" /> Upload New
                            </Button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <Button variant="outline" size="sm" onClick={() => {}}>
                            <Palette className="h-4 w-4 mr-2" /> Adjust Colors
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => {}}>
                            <Layers className="h-4 w-4 mr-2" /> Mipmaps
                          </Button>
                        </div>

                        <Button
                          variant="premium"
                          className="w-full py-3"
                          onClick={() => {
                            setIsEditing(false);
                          }}
                        >
                          Save Changes
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-96 rounded-xl border-2 border-dashed border-white/20 bg-dark-900/50">
                        <Image className="w-32 h-32 rounded-full mb-4 opacity-50" />
                        <p className="text-gray-400 text-sm">Texture preview</p>
                        <div className="mt-6 text-center">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">File Format</p>
                          <div className="flex gap-2 justify-center">
                            <Button variant="outline" size="sm">DDS</Button>
                            <Button variant="outline" size="sm">PNG</Button>
                            <Button variant="outline" size="sm">JPG</Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-96 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-gray-500">
                      <Image className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Select a texture</h3>
                    <p className="text-sm text-gray-400">Choose a texture from the library to begin editing.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs font-medium text-gray-400 uppercase mb-1">{children}</div>;
}

function EditIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  )
}
