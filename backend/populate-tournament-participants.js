import mongoose from 'mongoose';
import User from './models/User.js';
import Tournament from './models/Tournament.js';
import TournamentParticipant from './models/TournamentParticipant.js';
import dotenv from 'dotenv';

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/esports-platform');
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

// Sample user data
const sampleUsers = [
  {
    username: 'ProGamer123',
    email: 'progamer123@example.com',
    password: 'password123',
    displayName: 'Alex Chen',
    preferredGames: ['valorant', 'csgo'],
    gameStats: [
      { gameTitle: 'valorant', rank: 'Immortal 2', level: 85, winRate: 72, totalMatches: 150, totalWins: 108, totalLosses: 42 }
    ]
  },
  {
    username: 'FrostByte',
    email: 'frostbyte@example.com',
    password: 'password123',
    displayName: 'Emma Rodriguez',
    preferredGames: ['lol', 'valorant'],
    gameStats: [
      { gameTitle: 'lol', rank: 'Diamond 1', level: 92, winRate: 68, totalMatches: 200, totalWins: 136, totalLosses: 64 }
    ]
  },
  {
    username: 'ShadowHunter',
    email: 'shadowhunter@example.com',
    password: 'password123',
    displayName: 'Jake Thompson',
    preferredGames: ['apex', 'fortnite'],
    gameStats: [
      { gameTitle: 'apex', rank: 'Master', level: 78, winRate: 65, totalMatches: 120, totalWins: 78, totalLosses: 42 }
    ]
  },
  {
    username: 'CyberNinja',
    email: 'cyberninja@example.com',
    password: 'password123',
    displayName: 'Sarah Kim',
    preferredGames: ['overwatch2', 'valorant'],
    gameStats: [
      { gameTitle: 'overwatch2', rank: 'Grandmaster', level: 95, winRate: 74, totalMatches: 180, totalWins: 133, totalLosses: 47 }
    ]
  },
  {
    username: 'ThunderStrike',
    email: 'thunderstrike@example.com',
    password: 'password123',
    displayName: 'Mike Johnson',
    preferredGames: ['rocketleague', 'csgo'],
    gameStats: [
      { gameTitle: 'rocketleague', rank: 'Champion 2', level: 67, winRate: 70, totalMatches: 110, totalWins: 77, totalLosses: 33 }
    ]
  },
  {
    username: 'PhoenixRising',
    email: 'phoenixrising@example.com',
    password: 'password123',
    displayName: 'Lisa Park',
    preferredGames: ['dota2', 'lol'],
    gameStats: [
      { gameTitle: 'dota2', rank: 'Ancient 5', level: 89, winRate: 66, totalMatches: 160, totalWins: 106, totalLosses: 54 }
    ]
  }
];

// Sample tournament data
const sampleTournaments = [
  {
    tournamentName: 'Valorant Champions Cup',
    gameTitle: 'valorant',
    shortDescription: 'Premier Valorant tournament with massive prize pool',
    fullDescription: 'Join the ultimate Valorant competition featuring the best teams from around the world. Compete for glory and substantial prizes in this single-elimination tournament.',
    bracketType: 'single',
    teamType: 'team',
    maxParticipants: 16,
    seedingMethod: 'ranking',
    registrationType: 'open',
    registrationFee: 50,
    registrationDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    startTime: '19:00',
    timeZone: 'UTC',
    checkInWindow: 30,
    matchDuration: 90,
    mapPool: ['Bind', 'Haven', 'Split', 'Ascent', 'Icebox'],
    totalPrizePool: 10000,
    prizeDistribution: [
      { place: '1st', amount: 5000 },
      { place: '2nd', amount: 3000 },
      { place: '3rd', amount: 2000 }
    ],
    organizerName: 'Esports Arena',
    organizerEmail: 'organizer@esportsarena.com',
    supportContact: 'support@esportsarena.com',
    status: 'published'
  },
  {
    tournamentName: 'League of Legends Solo Championship',
    gameTitle: 'lol',
    shortDescription: 'Individual LoL tournament for skilled players',
    fullDescription: 'Test your individual skills in this exciting League of Legends solo tournament. Perfect for players looking to showcase their mechanical prowess.',
    bracketType: 'double',
    teamType: 'individual',
    maxParticipants: 32,
    seedingMethod: 'ranking',
    registrationType: 'open',
    registrationFee: 25,
    registrationDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    startTime: '18:00',
    timeZone: 'UTC',
    checkInWindow: 20,
    matchDuration: 45,
    mapPool: ['Summoner\'s Rift'],
    totalPrizePool: 5000,
    prizeDistribution: [
      { place: '1st', amount: 2500 },
      { place: '2nd', amount: 1500 },
      { place: '3rd', amount: 1000 }
    ],
    organizerName: 'LoL Masters',
    organizerEmail: 'organizer@lolmasters.com',
    supportContact: 'support@lolmasters.com',
    status: 'published'
  },
  {
    tournamentName: 'Apex Legends Battle Royale',
    gameTitle: 'apex',
    shortDescription: 'Fast-paced Apex Legends squad tournament',
    fullDescription: 'Compete in the ultimate Apex Legends tournament with your squad. Battle through multiple rounds to claim the championship.',
    bracketType: 'roundrobin',
    teamType: 'team',
    maxParticipants: 20,
    seedingMethod: 'random',
    registrationType: 'open',
    registrationFee: 30,
    registrationDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    startDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
    startTime: '20:00',
    timeZone: 'UTC',
    checkInWindow: 25,
    matchDuration: 60,
    mapPool: ['Kings Canyon', 'World\'s Edge', 'Olympus'],
    totalPrizePool: 7500,
    prizeDistribution: [
      { place: '1st', amount: 3750 },
      { place: '2nd', amount: 2250 },
      { place: '3rd', amount: 1500 }
    ],
    organizerName: 'Apex Pros',
    organizerEmail: 'organizer@apexpros.com',
    supportContact: 'support@apexpros.com',
    status: 'published'
  }
];

// Generate realistic participant data
const generateParticipantData = (user, tournament, index) => {
  const regions = ['na-east', 'na-west', 'eu', 'asia', 'oce'];
  const paymentMethods = ['paypal', 'stripe', 'crypto'];
  const paymentStatuses = ['pending', 'completed', 'failed'];
  const registrationStatuses = ['registered', 'checked-in'];
  
  // Determine if solo entry based on tournament team type
  const isSoloEntry = tournament.teamType === 'individual';
  
  // Generate team data for team tournaments
  const teamData = isSoloEntry ? {} : {
    teamName: `Team ${user.username}`,
    teamMembers: [
      {
        username: user.username,
        gameId: `${user.username}#${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
        rank: user.gameStats.find(stat => stat.gameTitle === tournament.gameTitle)?.rank || 'Unranked',
        role: 'Captain'
      },
      {
        username: `Teammate${index}A`,
        gameId: `Teammate${index}A#${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
        rank: 'Gold 2',
        role: 'Support'
      },
      {
        username: `Teammate${index}B`,
        gameId: `Teammate${index}B#${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
        rank: 'Platinum 1',
        role: 'Entry'
      }
    ]
  };

  // Generate performance data (for some participants)
  const hasPerformanceData = Math.random() > 0.5;
  const performanceData = hasPerformanceData ? {
    pointsEarned: Math.floor(Math.random() * 500) + 50,
    finalPlacement: Math.floor(Math.random() * tournament.maxParticipants) + 1,
    matchesWon: Math.floor(Math.random() * 8) + 1,
    matchesLost: Math.floor(Math.random() * 3),
    eliminatedIn: ['Quarter Finals', 'Semi Finals', 'Grand Finals', 'Group Stage'][Math.floor(Math.random() * 4)]
  } : {};

  return {
    tournament: tournament._id,
    user: user._id,
    isSoloEntry,
    ...teamData,
    gameId: `${user.username}#${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
    rank: user.gameStats.find(stat => stat.gameTitle === tournament.gameTitle)?.rank || 'Unranked',
    preferredRegion: regions[Math.floor(Math.random() * regions.length)],
    contactEmail: user.email,
    discordHandle: `${user.username}#${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
    phoneNumber: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    rulesAgreed: true,
    dataConsent: true,
    paymentAgreed: true,
    checkInAgreed: true,
    paymentStatus: paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)],
    paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
    paymentId: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    registrationStatus: registrationStatuses[Math.floor(Math.random() * registrationStatuses.length)],
    registrationDate: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)), // Within last 7 days
    checkInDate: Math.random() > 0.5 ? new Date(Date.now() - Math.floor(Math.random() * 24 * 60 * 60 * 1000)) : undefined,
    twoFactorEnabled: Math.random() > 0.7,
    ...performanceData
  };
};

// Main population function
const populateData = async () => {
  try {
    console.log('Starting data population...');

    // Clear existing participants
    await TournamentParticipant.deleteMany({});
    console.log('Cleared existing tournament participants');

    // Create or update users
    const users = [];
    for (const userData of sampleUsers) {
      let user = await User.findOne({ email: userData.email });
      if (!user) {
        user = await User.create(userData);
        console.log(`Created user: ${user.username}`);
      } else {
        console.log(`User already exists: ${user.username}`);
      }
      users.push(user);
    }

    // Create or update tournaments
    const tournaments = [];
    for (const tournamentData of sampleTournaments) {
      // Assign random creator from users
      const creator = users[Math.floor(Math.random() * users.length)];
      tournamentData.createdBy = creator._id;

      let tournament = await Tournament.findOne({ 
        tournamentName: tournamentData.tournamentName 
      });
      
      if (!tournament) {
        tournament = await Tournament.create(tournamentData);
        console.log(`Created tournament: ${tournament.tournamentName}`);
      } else {
        console.log(`Tournament already exists: ${tournament.tournamentName}`);
      }
      tournaments.push(tournament);
    }

    // Create tournament participants
    const participants = [];
    let participantCount = 0;

    for (const tournament of tournaments) {
      // Get users who play this game
      const eligibleUsers = users.filter(user => 
        user.preferredGames.includes(tournament.gameTitle)
      );

      // Add some random users too (they might be new to the game)
      const additionalUsers = users.filter(user => 
        !user.preferredGames.includes(tournament.gameTitle)
      ).slice(0, 2);

      const allUsers = [...eligibleUsers, ...additionalUsers];

      // Create participants (limit to max participants or available users)
      const maxToCreate = Math.min(tournament.maxParticipants, allUsers.length);
      const usersToUse = allUsers.slice(0, maxToCreate);

      for (let i = 0; i < usersToUse.length; i++) {
        const user = usersToUse[i];
        
        // Check if participant already exists
        const existingParticipant = await TournamentParticipant.findOne({
          tournament: tournament._id,
          user: user._id
        });

        if (!existingParticipant) {
          const participantData = generateParticipantData(user, tournament, i);
          const participant = await TournamentParticipant.create(participantData);
          participants.push(participant);
          participantCount++;
          
          console.log(`Created participant: ${user.username} -> ${tournament.tournamentName}`);
        }
      }
    }

    console.log('\n=== Data Population Summary ===');
    console.log(`Users: ${users.length}`);
    console.log(`Tournaments: ${tournaments.length}`);
    console.log(`Tournament Participants: ${participantCount}`);
    console.log('Population completed successfully!');

    // Display some statistics
    const totalParticipants = await TournamentParticipant.countDocuments();
    const soloEntries = await TournamentParticipant.countDocuments({ isSoloEntry: true });
    const teamEntries = await TournamentParticipant.countDocuments({ isSoloEntry: false });
    const checkedInParticipants = await TournamentParticipant.countDocuments({ registrationStatus: 'checked-in' });

    console.log('\n=== Statistics ===');
    console.log(`Total Participants: ${totalParticipants}`);
    console.log(`Solo Entries: ${soloEntries}`);
    console.log(`Team Entries: ${teamEntries}`);
    console.log(`Checked-in Participants: ${checkedInParticipants}`);

  } catch (error) {
    console.error('Error during population:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the script
const main = async () => {
  await connectDB();
  await populateData();
};

main().catch(console.error); 