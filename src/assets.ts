// This file manages all the assets for the application.
// To update images or music, simply add your files to the 'public' folder 
// and update the paths here, or use external URLs.

export const ASSETS = {
  // Lock Screen Background
  lockScreenBg: "https://picsum.photos/seed/bg/1920/1080", // Replace with "/assets/your-bg.jpg"
  
  // Lock Screen Profile Image
  profileImage: "https://picsum.photos/seed/profile/400/400", // Replace with "/assets/your-profile.jpg"

  // Gallery Images (Add as many as you like)
  gallery: [
    "https://picsum.photos/seed/g1/400/500",
    "https://picsum.photos/seed/g2/400/400",
    "https://picsum.photos/seed/g3/400/600",
    "https://picsum.photos/seed/g4/500/400",
    "https://picsum.photos/seed/g5/400/400",
    "https://picsum.photos/seed/g6/400/500",
    "https://picsum.photos/seed/g7/400/500",
    "https://picsum.photos/seed/g8/400/400",
  ],

  // Music Playlist
  // For local files, place them in public/music/ and reference like "/music/song.mp3"
  music: [
    {
      id: '1',
      title: "Cute Song 1",
      file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Replace with local path
      cover: "https://picsum.photos/seed/music1/300/300",
    },
    {
      id: '2',
      title: "Romantic Melody",
      file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      cover: "https://picsum.photos/seed/music2/300/300",
    },
    {
      id: '3',
      title: "Sweet Memories",
      file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      cover: "https://picsum.photos/seed/music3/300/300",
    },
  ]
};
