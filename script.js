class PrayerSongApp {
    constructor() {
        this.initializeEventListeners();
        this.setupCharacterCount();
    }

    initializeEventListeners() {
        document.getElementById('generateBtn').addEventListener('click', () => this.generateSong());
        document.getElementById('newPrayerBtn').addEventListener('click', () => this.resetApp());
        document.getElementById('shareBtn').addEventListener('click', () => this.shareSong());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadSong());
        
        // Template buttons
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.useTemplate(e.target.dataset.template));
        });
    }

    setupCharacterCount() {
        const textarea = document.getElementById('prayerInput');
        const counter = document.getElementById('charCount');
        
        textarea.addEventListener('input', () => {
            const count = textarea.value.length;
            counter.textContent = count;
            
            if (count > 500) {
                counter.style.color = '#dc3545';
            } else {
                counter.style.color = '#6c757d';
            }
        });
    }

    useTemplate(templateType) {
        const templates = {
            gratitude: "Thank you for the blessings in my life, for the love that surrounds me, and for the strength to face each day with gratitude and grace.",
            healing: "I pray for healing and comfort for those who are suffering. May they find peace, strength, and restoration in body, mind, and spirit.",
            peace: "I seek inner peace and tranquility. May my heart be calm, my mind be still, and my spirit find harmony with the world around me.",
            strength: "Grant me the courage to face challenges, the wisdom to make good decisions, and the strength to persevere through difficult times."
        };
        
        document.getElementById('prayerInput').value = templates[templateType] || '';
        document.getElementById('prayerInput').dispatchEvent(new Event('input'));
    }

    async generateSong() {
        const prayerText = document.getElementById('prayerInput').value.trim();
        
        if (!prayerText) {
            this.showAlert('Please enter your prayer or intention', 'warning');
            return;
        }
        
        if (prayerText.length > 500) {
            this.showAlert('Please keep your prayer under 500 characters', 'warning');
            return;
        }

        this.showLoadingState();

        try {
            // Simulate API call - replace with your actual endpoint
            const result = await this.mockAPICall(prayerText);
            this.displayResults(result);
        } catch (error) {
            this.showAlert('Error generating song. Please try again.', 'danger');
            this.resetApp();
        }
    }

    async mockAPICall(prayerText) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Mock response - replace this with actual API call to your backend/AI service
        return {
            audioUrl: 'https://example.com/audio/prayersong.mp3', // Replace with actual audio URL
            lyrics: this.generateMockLyrics(prayerText),
            title: `PrayerSong - ${new Date().toLocaleDateString()}`
        };
    }

    generateMockLyrics(prayerText) {
        // Simple mock lyrics generation - replace with actual AI integration
        const lines = prayerText.split('. ').filter(line => line.length > 0);
        const chorus = "In this moment of grace,\nIn this sacred space,\nMy heart finds its place,\nIn your loving embrace.";
        
        let lyrics = "Verse 1:\n";
        lines.forEach((line, index) => {
            lyrics += `${line}\n`;
            if (index === Math.floor(lines.length / 2) - 1) {
                lyrics += "\nChorus:\n" + chorus + "\n\nVerse 2:\n";
            }
        });
        
        lyrics += `\nChorus:\n${chorus}\n\nBridge:\nThrough every joy and pain,\nLike gentle summer rain,\nYour love will remain,\nAgain and again.`;
        
        return lyrics;
    }

    showLoadingState() {
        document.getElementById('inputSection').style.display = 'none';
        document.getElementById('loadingSection').style.display = 'block';
        document.getElementById('resultsSection').style.display = 'none';
    }

    displayResults(result) {
        document.getElementById('loadingSection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'block';
        
        const audioPlayer = document.getElementById('audioPlayer');
        const lyricsDisplay = document.getElementById('lyricsDisplay');
        
        // In a real implementation, you'd use the actual audio URL from your API
        // For now, we'll use a placeholder or you can add a sample MP3
        audioPlayer.src = result.audioUrl;
        lyricsDisplay.textContent = result.lyrics;
        
        // Store current result for download/share
        this.currentResult = result;
    }

    resetApp() {
        document.getElementById('inputSection').style.display = 'block';
        document.getElementById('loadingSection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('prayerInput').value = '';
        document.getElementById('charCount').textContent = '0';
        document.getElementById('charCount').style.color = '#6c757d';
    }

    downloadSong() {
        // Mock download functionality
        this.showAlert('Download feature would be implemented with actual audio file', 'info');
        
        // In real implementation:
        // const link = document.createElement('a');
        // link.href = this.currentResult.audioUrl;
        // link.download = `prayersong-${Date.now()}.mp3`;
        // link.click();
    }

    shareSong() {
        if (navigator.share) {
            navigator.share({
                title: 'My PrayerSong',
                text: 'Listen to my prayer transformed into music',
                url: window.location.href
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                this.showAlert('Link copied to clipboard!', 'success');
            });
        }
    }

    showAlert(message, type) {
        // Simple alert display - you could use Bootstrap toasts
        alert(`${type.toUpperCase()}: ${message}`);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PrayerSongApp();
});