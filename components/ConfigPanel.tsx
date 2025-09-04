
import React, { useRef } from 'react';
import { VideoConfig } from '../types';
import { aspectRatios, resolutions, durations } from '../constants';
import { UploadIcon, SparklesIcon, XCircleIcon } from './icons';

interface ConfigPanelProps {
  config: VideoConfig;
  onConfigChange: (newConfig: Partial<VideoConfig>) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, onConfigChange, onGenerate, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onConfigChange({ imageFile: file, imagePreviewUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const removeImage = () => {
    onConfigChange({ imageFile: null, imagePreviewUrl: null });
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  
  const CustomRadio = <T extends string>({ name, options, selected, onChange }: { name: string, options: readonly T[], selected: T, onChange: (value: T) => void }) => (
    <div className="flex flex-wrap gap-2">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
            selected === option 
              ? 'bg-brand-primary text-white shadow-md' 
              : 'bg-neutral-700 hover:bg-neutral-600 text-neutral-200'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );

  return (
    <div className="bg-neutral-800 rounded-2xl p-4 md:p-6 space-y-6 shadow-2xl h-full">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-200">Configuration</h2>
      
      {/* Prompt */}
      <div className="space-y-2">
        <label htmlFor="prompt" className="font-semibold text-neutral-300">Prompt</label>
        <textarea
          id="prompt"
          value={config.prompt}
          onChange={(e) => onConfigChange({ prompt: e.target.value })}
          placeholder="Enter a plain text or JSON prompt..."
          className="w-full h-32 p-3 bg-neutral-900 border-2 border-neutral-700 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors duration-200 resize-none"
        />
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
         <label className="font-semibold text-neutral-300">Reference Image (Optional)</label>
         {config.imagePreviewUrl ? (
          <div className="relative group">
            <img src={config.imagePreviewUrl} alt="Preview" className="w-full h-40 object-cover rounded-lg" />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-brand-danger transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Remove image"
            >
              <XCircleIcon className="w-6 h-6" />
            </button>
          </div>
         ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-40 flex flex-col items-center justify-center border-2 border-dashed border-neutral-600 rounded-lg hover:border-brand-primary hover:bg-neutral-700/50 transition-colors duration-200"
          >
            <UploadIcon className="w-8 h-8 text-neutral-400 mb-2" />
            <span className="text-neutral-300 font-medium">Click to upload image</span>
            <span className="text-xs text-neutral-500">PNG, JPG, WEBP</span>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
            />
          </button>
         )}
      </div>

      <div className="text-xs text-neutral-500 bg-neutral-900/50 p-2 rounded-md">
          <strong>Note:</strong> Aspect Ratio, Sound, Resolution, and Duration settings are for UI demonstration. The underlying VEO model API does not yet support these parameters. The generated video will use the model's default settings.
      </div>
      
      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        <div className="space-y-2">
          <label className="font-semibold text-neutral-300">Aspect Ratio</label>
          <CustomRadio name="aspectRatio" options={aspectRatios} selected={config.aspectRatio} onChange={(v) => onConfigChange({ aspectRatio: v })}/>
        </div>
        <div className="space-y-2">
          <label className="font-semibold text-neutral-300">Resolution</label>
          <CustomRadio name="resolution" options={resolutions} selected={config.resolution} onChange={(v) => onConfigChange({ resolution: v })}/>
        </div>
        <div className="space-y-2 col-span-1 sm:col-span-2">
          <label className="font-semibold text-neutral-300">Duration</label>
          <CustomRadio name="duration" options={durations} selected={config.duration} onChange={(v) => onConfigChange({ duration: v })}/>
        </div>
        <div className="flex items-center space-x-3">
          <label htmlFor="sound-toggle" className="font-semibold text-neutral-300">Enable Sound</label>
          <button
            id="sound-toggle"
            onClick={() => onConfigChange({ enableSound: !config.enableSound })}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${config.enableSound ? 'bg-brand-secondary' : 'bg-neutral-600'}`}
          >
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${config.enableSound ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-500 transition-colors duration-300 disabled:bg-neutral-600 disabled:cursor-not-allowed shadow-lg"
      >
        <SparklesIcon className="w-5 h-5" />
        {isLoading ? 'Generating...' : 'Generate Video'}
      </button>
    </div>
  );
};

export default ConfigPanel;
