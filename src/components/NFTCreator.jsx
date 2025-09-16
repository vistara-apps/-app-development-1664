import React, { useState } from 'react';
import { Image, Upload, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const NFTCreator = () => {
  const [formData, setFormData] = useState({
    collectionName: '',
    description: '',
    symbol: '',
    maxSupply: '',
    baseUri: '',
    royaltyPercentage: '5'
  });
  const [step, setStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [paid, setPaid] = useState(false);
  const [created, setCreated] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const { createSession } = usePaymentContext();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(files.slice(0, 10)); // Limit to 10 files
  };

  const handlePayment = async () => {
    try {
      setIsCreating(true);
      await createSession();
      setPaid(true);
      setTimeout(() => {
        setCreated(true);
        setStep(3);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const isFormValid = formData.collectionName && formData.symbol && formData.maxSupply;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card rounded-lg p-6 neon-border">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 bg-opacity-20">
            <Image className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold gradient-text">Create NFT Collection</h2>
            <p className="text-muted-foreground">Launch your unique digital collectibles on Base</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-4 mb-6">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNum ? 'bg-primary text-background' : 'bg-accent text-muted-foreground'
              }`}>
                {stepNum}
              </div>
              {stepNum < 3 && (
                <div className={`w-8 h-8 mx-2 ${
                  step > stepNum ? 'bg-primary' : 'bg-accent'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="text-sm text-muted-foreground">
          Step {step} of 3: {
            step === 1 ? 'Collection Details & Assets' :
            step === 2 ? 'Payment & Deployment' :
            'Confirmation'
          }
        </div>
      </div>

      {/* Step 1: Collection Details & Assets */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Collection Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Collection Name</label>
                <input
                  type="text"
                  name="collectionName"
                  value={formData.collectionName}
                  onChange={handleInputChange}
                  placeholder="e.g., Abstract Art Collection"
                  className="w-full p-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your NFT collection..."
                  rows={3}
                  className="w-full p-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Symbol</label>
                  <input
                    type="text"
                    name="symbol"
                    value={formData.symbol}
                    onChange={handleInputChange}
                    placeholder="e.g., ABSTRACT"
                    className="w-full p-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Max Supply</label>
                  <input
                    type="number"
                    name="maxSupply"
                    value={formData.maxSupply}
                    onChange={handleInputChange}
                    placeholder="100"
                    className="w-full p-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Royalty Percentage</label>
                <input
                  type="number"
                  name="royaltyPercentage"
                  value={formData.royaltyPercentage}
                  onChange={handleInputChange}
                  placeholder="5"
                  min="0"
                  max="10"
                  className="w-full p-3 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Percentage of secondary sales you'll receive (0-10%)
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Upload Assets</h3>
            
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="font-medium mb-2">Upload your NFT assets</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Upload up to 10 images (PNG, JPG, GIF) for your collection
              </p>
              <label className="inline-block px-4 py-2 bg-primary text-background rounded-lg cursor-pointer hover:bg-primary/90">
                Choose Files
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium mb-2">Uploaded Files ({uploadedFiles.length})</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="p-2 bg-accent/20 rounded-lg">
                      <p className="text-xs truncate">{file.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!isFormValid}
            className="w-full p-3 rounded-lg bg-primary text-background font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Payment & Deployment */}
      {step === 2 && (
        <div className="glass-card rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Deploy Your NFT Collection</h3>
          
          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-lg bg-accent/20 border border-accent">
              <h4 className="font-medium mb-2">Collection Summary</h4>
              <div className="text-sm space-y-1 text-muted-foreground">
                <p><span className="text-foreground">Name:</span> {formData.collectionName}</p>
                <p><span className="text-foreground">Symbol:</span> {formData.symbol}</p>
                <p><span className="text-foreground">Max Supply:</span> {formData.maxSupply}</p>
                <p><span className="text-foreground">Royalty:</span> {formData.royaltyPercentage}%</p>
                <p><span className="text-foreground">Assets:</span> {uploadedFiles.length} files</p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-foreground mb-1">Deployment Cost</p>
                  <p className="text-muted-foreground">
                    A fee of $0.005 is required to deploy your NFT collection smart contract and upload metadata to IPFS.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handlePayment}
            disabled={isCreating || paid}
            className="w-full p-3 rounded-lg bg-primary text-background font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : paid ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>Payment Successful - Deploying...</span>
              </>
            ) : (
              <>
                <span>Pay $0.005 & Deploy Collection</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === 3 && created && (
        <div className="glass-card rounded-lg p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-xl font-semibold gradient-text mb-2">
            NFT Collection Created Successfully!
          </h3>
          <p className="text-muted-foreground mb-6">
            Your {formData.collectionName} collection has been deployed to Base with {uploadedFiles.length} assets.
          </p>

          <div className="p-4 rounded-lg bg-accent/20 border border-accent mb-6">
            <p className="text-sm text-muted-foreground mb-2">Contract Address:</p>
            <p className="font-mono text-sm bg-input p-2 rounded border">
              0xabcdef1234567890abcdef1234567890abcdef12
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 p-3 rounded-lg bg-primary text-background font-medium hover:bg-primary/90">
              View Collection
            </button>
            <button 
              onClick={() => {
                setStep(1);
                setFormData({
                  collectionName: '',
                  description: '',
                  symbol: '',
                  maxSupply: '',
                  baseUri: '',
                  royaltyPercentage: '5'
                });
                setPaid(false);
                setCreated(false);
                setUploadedFiles([]);
              }}
              className="flex-1 p-3 rounded-lg bg-accent text-foreground font-medium hover:bg-accent/80"
            >
              Create Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NFTCreator;