import React, { useState, useEffect } from 'react';
import './IndiBreed.css';
import { Link } from 'react-router-dom';

// A simple Modal component for reuse
const Modal = ({ title, content, isOpen, onClose, isHtml = false }) => {
    if (!isOpen) {
        return null;
    }
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button onClick={onClose} className="modal-close-btn">&times;</button>
                <h2>{title}</h2>
                {isHtml ? <div dangerouslySetInnerHTML={{ __html: content }} /> : <p>{content}</p>}
            </div>
        </div>
    );
};

// ImageUploader component for the upload functionality
const ImageUploader = ({ onPredictionResult, className }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setIsLoading(true);
        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            const response = await fetch('http://localhost:5000/predict', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                onPredictionResult(`Prediction failed: ${errorData.error}`);
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            onPredictionResult(data.ai_response);
        } catch (error) {
            console.error('Upload failed:', error);
            onPredictionResult("Prediction failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={className}>
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload} disabled={isLoading || !selectedFile}>
                {isLoading ? 'Predicting...' : 'Upload & Predict'}
            </button>
        </div>
    );
};


const IndiBreed = () => {
    const [scrollIndex, setScrollIndex] = useState(0);
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
    const [infoModalContent, setInfoModalContent] = useState({ title: '', content: '' });

    // State for the new prediction pop-up
    const [isPredictionModalOpen, setIsPredictionModalOpen] = useState(false);
    const [predictionContent, setPredictionContent] = useState('');

    const teamMembers = [
        { name: 'Abinaya S', description: 'Full Stack Developer. Abinaya designs and develops the complete web platform, handling both frontend and backend with the MERN stack, ensuring seamless performance, scalability, and user-friendly experiences tailored for field-level workers.', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=A' },
        { name: 'Hemanth', description: 'AI & ML Specialist. Hemanth builds and optimizes deep learning models using TensorFlow, EfficientNet, and Vision Transformers, driving accurate breed recognition while enabling continuous improvement through retraining pipelines and real-world field data feedback integration.', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=H' },
        { name: 'Nivedha', description: 'Data Analyst. Nivedha analyzes, validates, and interprets large datasets, transforming raw animal image and metadata into actionable insights that improve prediction accuracy and strengthen the decision-support features of the IndiBreed platform.', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=N' },
        { name: 'Nuha', description: ' Data Scraper . Khadeeja specializes in sourcing, cleaning, and organizing diverse cattle and buffalo image datasets from trusted sources, forming the foundation for robust AI training and helping address India’s vast breed diversity', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=N' },
        { name: 'Dhayanesh', description: 'UI/UX & Integrations .Dhayanesh crafts intuitive interfaces and manages core system integrations, bridging AI predictions with BPA through secure APIs, while ensuring accessibility, smooth workflows, and a guided experience for field-level workers.', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=D' },
        { name: 'Lakshmi', description: ' Data Scraper . Bhargavi curates and prepares structured datasets by scraping and refining breed information, ensuring model training data is comprehensive, accurate, and reflective of real-world variations across animals and environmental conditions.', image: 'https://placehold.co/150x150/ecfdf5/16a34a?text=L' },
    ];

    const infoSections = {
        'What is IndiBreed?': {
            title: 'What is IndiBreed?',
            content: "An AI-driven platform that unifies cattle breed recognition and BPA data into one reliable, farmer-ready solution. It's a next-gen platform that uses AI to accurately identify Indian cattle and buffalo breeds from an image."
        },
        'Why IndiBreed?': {
            title: 'Why IndiBreed?',
            content: "Traditional breed identification can be time-consuming and often requires expert knowledge. IndiBreed provides an instant, on-the-go solution that helps in genetic tracking, health management, and maintaining breed purity, all crucial for the sustainability of Indian livestock."
        },
        'How It Works': {
            title: 'How It Works',
            content: "Simply upload a clear photo of your cattle or buffalo. Our AI model analyzes key features, such as horn shape, coat color, and body structure, to match the animal with its specific breed from our extensive database of Indian breeds. The results are delivered in seconds with a high degree of accuracy."
        },
        'What Makes IndiBreed Unique?': {
            title: 'What Makes IndiBreed Unique?',
            content: "Unlike generic recognition tools, IndiBreed is specifically trained on a vast dataset of indigenous Indian cattle and buffalo breeds. This specialized focus ensures superior accuracy for local breeds like Gir, Sahiwal, Kankrej, and Murrah, making our platform a valuable resource for the Indian agricultural sector."
        },
        'Benefits At a Glance': {
            title: 'Benefits At a Glance',
            content: "Instant breed identification for better farm management, improved genetic record-keeping, enhanced health monitoring, and contribution to a comprehensive database of Indian livestock. It's a tool designed to increase productivity and support the rural economy."
        },
        'Join the IndiBreed Movement': {
            title: 'Join the IndiBreed Movement',
            content: "Become a part of our mission to revolutionize livestock management in India. By using IndiBreed, you're not just identifying a breed; you're contributing valuable data that helps us refine our models and build a smarter, more sustainable future for agriculture."
        },
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setScrollIndex(prevIndex => (prevIndex + 1) % teamMembers.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [teamMembers.length]);

    const handleScroll = (direction) => {
        if (direction === 'next') {
            setScrollIndex(prevIndex => (prevIndex + 1) % teamMembers.length);
        } else if (direction === 'prev') {
            setScrollIndex(prevIndex => (prevIndex - 1 + teamMembers.length) % teamMembers.length);
        }
    };

    const openInfoModal = (sectionName) => {
        setInfoModalContent(infoSections[sectionName]);
        setIsInfoModalOpen(true);
    };

    const closeInfoModal = () => {
        setIsInfoModalOpen(false);
    };

    // Handler function for the prediction result
    const handlePredictionResult = (result) => {
        setPredictionContent(result);
        setIsPredictionModalOpen(true);
    };

    const closePredictionModal = () => {
        setIsPredictionModalOpen(false);
    };

    return (
        <div className="bg-green-50 min-h-screen">
            <div className="container">
                {/* Header Section */}
                <header>
                    <h1>
                        IndiBreed: Smarter Breed Recognition for a Smarter Future
                    </h1>
                    <p>
                        Welcome to IndiBreed — the next-gen platform for easy and reliable cattle and buffalo breed recognition.
                    </p>
                </header>

                {/* Info Buttons */}
                <section className="info-buttons-section">
                    {Object.keys(infoSections).map((key, index) => (
                        <button
                            key={index}
                            className={`info-btn ${isInfoModalOpen && infoModalContent.title === infoSections[key].title ? 'active' : ''}`}
                            onClick={() => openInfoModal(key)}
                        >
                            {key}
                        </button>
                    ))}
                </section>

                {/* Action Buttons */}
                <section className="action-buttons-section">
                    <div className="action-buttons-group">
                        <ImageUploader onPredictionResult={handlePredictionResult} className="action-btn" />
                        <Link to="/species-guide" className="action-btn">
                            <span className="button-text">Species Guide</span>
                        </Link>
                    </div>
                </section>

                {/* Team Scroller Section */}
                <section className="team-section">
                    <h2>Meet Our Team</h2>
                    <div className="team-carousel-wrapper">
                        <button
                            onClick={() => handleScroll('prev')}
                            className="scroller-btn scroller-btn-left"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </button>
                        <div className="team-scroller-container">
                            <div
                                className="team-scroller-inner"
                                style={{ transform: `translateX(-${scrollIndex * 100}%)` }}
                            >
                                {teamMembers.map((member, index) => (
                                    <div key={index} className="team-card">
                                        <div className="team-card-inner">
                                            <img src={member.image} alt={member.name} />
                                            <h3>{member.name}</h3>
                                            <p>{member.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={() => handleScroll('next')}
                            className="scroller-btn scroller-btn-right"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="footer">
                © 2025 IndiBreed. All rights reserved.
            </footer>

            {/* Modal for Info Sections */}
            <Modal
                title={infoModalContent.title}
                content={infoModalContent.content}
                isOpen={isInfoModalOpen}
                onClose={closeInfoModal}
            />

            {/* Modal for AI Prediction Results */}
            <Modal
                title="AI Prediction Result"
                content={predictionContent}
                isOpen={isPredictionModalOpen}
                onClose={closePredictionModal}
            />
        </div>
    );
};

export default IndiBreed;