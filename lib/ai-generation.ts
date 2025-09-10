// AI Image Generation utilities
export interface DesignPrompt {
  description: string
  style: string
  material: string
  colors: string
  vibe: string
}

export interface GeneratedDesign {
  id: string
  name: string
  prompt: DesignPrompt
  imageUrl: string
  createdAt: Date
  status: "generating" | "completed" | "failed"
  userId: string
}

// Style options for sneaker customization
export const STYLE_OPTIONS = [
  { value: "high-top", label: "High-Top", description: "Classic basketball style" },
  { value: "low-top", label: "Low-Top", description: "Casual everyday wear" },
  { value: "mid-top", label: "Mid-Top", description: "Perfect balance" },
  { value: "running", label: "Running", description: "Athletic performance" },
  { value: "casual", label: "Casual", description: "Street style" },
  { value: "boot", label: "Boot", description: "Rugged outdoor" },
]

export const MATERIAL_OPTIONS = [
  { value: "leather", label: "Leather", description: "Premium genuine leather" },
  { value: "canvas", label: "Canvas", description: "Classic textile material" },
  { value: "mesh", label: "Mesh", description: "Breathable athletic mesh" },
  { value: "suede", label: "Suede", description: "Soft textured finish" },
  { value: "synthetic", label: "Synthetic", description: "Modern performance materials" },
  { value: "knit", label: "Knit", description: "Flexible woven fabric" },
]

export const COLOR_OPTIONS = [
  { value: "black", label: "Black", hex: "#000000" },
  { value: "white", label: "White", hex: "#FFFFFF" },
  { value: "red", label: "Red", hex: "#EF4444" },
  { value: "blue", label: "Blue", hex: "#3B82F6" },
  { value: "green", label: "Green", hex: "#10B981" },
  { value: "yellow", label: "Yellow", hex: "#F59E0B" },
  { value: "purple", label: "Purple", hex: "#8B5CF6" },
  { value: "pink", label: "Pink", hex: "#EC4899" },
  { value: "gray", label: "Gray", hex: "#6B7280" },
  { value: "multicolor", label: "Multicolor", hex: "linear-gradient(45deg, #EF4444, #3B82F6, #10B981)" },
]

export const VIBE_OPTIONS = [
  { value: "futuristic", label: "Futuristic", description: "Sci-fi inspired design" },
  { value: "retro", label: "Retro", description: "Vintage throwback style" },
  { value: "minimalist", label: "Minimalist", description: "Clean and simple" },
  { value: "bold", label: "Bold", description: "Eye-catching and vibrant" },
  { value: "elegant", label: "Elegant", description: "Sophisticated and refined" },
  { value: "streetwear", label: "Streetwear", description: "Urban culture inspired" },
  { value: "athletic", label: "Athletic", description: "Performance focused" },
  { value: "luxury", label: "Luxury", description: "Premium high-end" },
]

// Generate AI image using Pollinations API
export async function generateSneakerImage(prompt: DesignPrompt): Promise<string> {
  // Construct detailed prompt for AI generation
  const fullPrompt = `professional product photography of a ${prompt.style} sneaker, ${prompt.description}, made of ${prompt.material}, ${prompt.colors} color scheme, ${prompt.vibe} aesthetic, white background, high quality, detailed, 4k resolution, studio lighting, commercial photography`

  // Encode prompt for URL
  const encodedPrompt = encodeURIComponent(fullPrompt)

  // Use Pollinations API for image generation
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&seed=${Date.now()}`

  // Simulate API delay for realistic experience
  await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 3000))

  return imageUrl
}

// Save design to local storage (demo implementation)
export function saveDesign(design: GeneratedDesign): void {
  const savedDesigns = getSavedDesigns()
  savedDesigns.push(design)
  localStorage.setItem("bavasneaks_designs", JSON.stringify(savedDesigns))
}

// Get saved designs from local storage
export function getSavedDesigns(): GeneratedDesign[] {
  if (typeof window === "undefined") return []

  const saved = localStorage.getItem("bavasneaks_designs")
  if (!saved) return []

  try {
    return JSON.parse(saved)
  } catch {
    return []
  }
}

// Delete design from local storage
export function deleteDesign(designId: string): void {
  const savedDesigns = getSavedDesigns().filter((d) => d.id !== designId)
  localStorage.setItem("bavasneaks_designs", JSON.stringify(savedDesigns))
}
