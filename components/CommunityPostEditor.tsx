import { useState, useRef } from "react";
import { ArrowLeft, Image as ImageIcon, Type, X, ArrowUp, ArrowDown, Upload } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

interface CommunityPostEditorProps {
  postId?: number;
  onNavigate: (page: string) => void;
}

const categories = [
  { id: "korean", name: "한식" },
  { id: "western", name: "양식" },
  { id: "japanese", name: "일식" },
  { id: "chinese", name: "중식" },
  { id: "dessert", name: "디저트" },
];

interface ContentBlock {
  id: string;
  type: "text" | "image";
  value: string; // text content or image URL
  file?: File; // for image upload
}

export function CommunityPostEditor({ postId, onNavigate }: CommunityPostEditorProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("korean");
  const [blocks, setBlocks] = useState<ContentBlock[]>([
    { id: "1", type: "text", value: "" }
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Post submitted:", { title, category, blocks });
    onNavigate("community");
  };

  const addTextBlock = () => {
    setBlocks([...blocks, { id: Date.now().toString(), type: "text", value: "" }]);
  };

  const addImageBlock = () => {
    // Trigger file input
    fileInputRef.current?.click();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setBlocks([...blocks, { 
        id: Date.now().toString(), 
        type: "image", 
        value: imageUrl,
        file: file
      }]);
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const updateBlock = (id: string, value: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, value } : b));
  };

  const removeBlock = (id: string) => {
    if (blocks.length > 1) {
      setBlocks(blocks.filter(b => b.id !== id));
    } else {
      // If only one block, just clear it if it's text, or switch to empty text if it's image
      setBlocks([{ id: Date.now().toString(), type: "text", value: "" }]);
    }
  };

  const moveBlock = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === blocks.length - 1)
    ) return;

    const newBlocks = [...blocks];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
    setBlocks(newBlocks);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF6F0] to-white py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => onNavigate("community")}
            className="mb-4 text-[#6B5642] hover:text-[#4A3F2E]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로
          </Button>
          <h1 className="text-3xl text-[#4A3F2E]">
            {postId ? "게시글 수정" : "새 게시글 작성"}
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-[#E8DCC4]">
          <div className="space-y-6">
            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-[#4A3F2E]">카테고리</Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-[#D4B896] rounded-lg bg-[#FAF6F0] text-[#4A3F2E] focus:outline-none focus:ring-2 focus:ring-[#8B6F47]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#4A3F2E]">제목</Label>
              <Input
                id="title"
                type="text"
                placeholder="게시글 제목을 입력하세요"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-[#FAF6F0] border-[#D4B896]"
                required
              />
            </div>

            {/* Content Blocks */}
            <div className="space-y-4">
              <Label className="text-[#4A3F2E]">내용</Label>
              <div className="space-y-4 min-h-[300px] p-4 bg-[#FAF6F0] rounded-lg border border-[#D4B896]">
                {blocks.map((block, index) => (
                  <div key={block.id} className="relative group bg-white p-4 rounded-lg border border-[#E8DCC4] shadow-sm">
                    {/* Block Controls */}
                    <div className="absolute right-2 top-2 flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-1 rounded-md backdrop-blur-sm">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-[#8B7355]"
                        onClick={() => moveBlock(index, "up")}
                        disabled={index === 0}
                      >
                        <ArrowUp className="w-3 h-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-[#8B7355]"
                        onClick={() => moveBlock(index, "down")}
                        disabled={index === blocks.length - 1}
                      >
                        <ArrowDown className="w-3 h-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-red-500 hover:text-red-600"
                        onClick={() => removeBlock(block.id)}
                        disabled={blocks.length === 1 && block.type === "text" && block.value === ""}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>

                    {block.type === "text" ? (
                      <Textarea
                        value={block.value}
                        onChange={(e) => updateBlock(block.id, e.target.value)}
                        placeholder="내용을 입력하세요..."
                        className="border-none shadow-none resize-none focus-visible:ring-0 p-0 min-h-[100px]"
                      />
                    ) : (
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                        <img 
                          src={block.value} 
                          alt="Upload preview" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Block Buttons */}
              <div className="flex gap-2 justify-center py-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={addTextBlock}
                  className="border-[#D4B896] text-[#6B5642] bg-white hover:bg-[#F5EDE2]"
                >
                  <Type className="w-4 h-4 mr-2" />
                  텍스트 추가
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={addImageBlock}
                  className="border-[#D4B896] text-[#6B5642] bg-white hover:bg-[#F5EDE2]"
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  사진 추가
                </Button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-4 border-t border-[#E8DCC4]">
              <Button
                type="button"
                variant="outline"
                onClick={() => onNavigate("community")}
                className="border-[#D4B896] text-[#6B5642]"
              >
                취소
              </Button>
              <Button
                type="submit"
                className="bg-[#8B6F47] hover:bg-[#6B5842] text-[#F5EDE2]"
              >
                {postId ? "수정하기" : "작성하기"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
