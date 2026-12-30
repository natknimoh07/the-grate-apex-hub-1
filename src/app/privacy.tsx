import { LegalPage } from '@/components/legal-page';
import { FULL_ACCOUNT_DELETION } from '@/lib/account';

// GRATEAPEX privacy policy (public: /privacy). Keep it in step with what
// the app actually stores — see firestore.grate-apex.rules, data/social.ts, lib/account.ts,
// lib/analytics.ts (usage numbers), lib/crash-report.ts and api/ai.mjs (AI providers).
export default function PrivacyScreen() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="30 December 2026"
      intro="GrAte Apex Hub is a learning app for medical students, developed by OrigiNate. This policy explains what we collect when you use GrAte Apex Hub, why, and the choices you have."
      sections={[
        {
          title: 'What we collect',
          points: [
            'Account: your email address and password. Passwords are stored only as a secure one-way hash by our authentication provider — nobody at GrAte Apex Hub can read them.',
            'If you continue with Google: your name, email address and profile picture link from your Google account. We never receive your Google password or any other Google data.',
            'Profile: your display name, username, avatar, bio, class and semester, and your privacy choices.',
            'Learning: lessons you complete, XP, quiz and question answers and scores, your review schedule and streak, and a timeline of learning events (for example, “lesson completed”).',
            'Social: who you follow and who follows you, your posts, comments, likes, stories, study groups, messages and notifications, and when you were last online if you share that.',
            'AI study help: the questions you ask and the answers you get, saved to your account so you can come back to them.',
            'Reports you send us: question reports, reports about posts or people, app ratings and suggestions, with your account so we can follow them up.',
          ],
        },
        {
          title: 'How we count app use',
          paragraphs: [
            'We count how the app is used so we can see which parts help learners, fix what does not work and decide what to build next. We look at totals and trends, not at what one person is doing.',
          ],
          points: [
            'What is counted: pages and features opened, actions such as finishing a lesson or battle, how far through a quiz people get, how often AI study help is used, your class and semester, and general details such as the type of device and browser, the country or region, and how fast pages load.',
            'Google Analytics links these counts to a code for your account, not to your name. We do not send it your name, email address, username, answers or messages.',
            'Vercel and Cloudflare also count visits to the web app and measure its speed.',
            'If a search in “Find anything” finds nothing, we count the words searched for, without your name or account, so we know what to add.',
            'If something breaks, the app sends us a crash report: the error, the page, your type of device and browser, the time and your account code. We use it only to find and fix the problem, and keep totals of each error without your account code.',
          ],
        },
        {
          title: 'Why we use it',
          points: [
            'To create your account and keep you signed in.',
            'To save your progress so it follows you to any device.',
            'To schedule reviews and suggest what to study next.',
            'To let you find classmates and see your friends’ progress.',
            'To answer reports, fix problems and improve the app.',
          ],
          paragraphs: ['We do not sell your data, show ads, or use your data for advertising.'],
        },
        {
          title: 'What other learners can see',
          paragraphs: [
            'Any signed-in learner can see your profile: your name, username, avatar, bio, class, XP and streak, and your place in leagues and leaderboards. They can also see posts you share with everyone, your stories and results you choose to share.',
            'Friends can also see posts you share with friends only and, if activity sharing is on, your learning milestones. People you message can see when you are online if you share that.',
            'Other learners cannot see your answers to lessons and quizzes, your AI chats or your email address. In Settings → Privacy you can turn off activity sharing, online status and read receipts, stop students finding you in search, and block people.',
          ],
        },
        {
          title: 'Where your data is kept',
          paragraphs: [
            'Your account and learning data are stored with Google Firebase (Authentication and Cloud Firestore) and protected by access rules so each learner can only read their own private data. Photos and videos you share are stored with Cloudinary. The web app is hosted by Vercel. Google sign-in is used only if you choose it.',
            'When you use AI study help, your question, the recent messages in that chat and the lesson text are sent to an AI provider (Google Gemini or Groq) to write the answer. We do not add your name or email address. Please do not type personal details, or details about patients, into it.',
            'Reports, ratings and crash details are emailed to our team through Resend or Formspree. These services may process data outside Ghana.',
          ],
        },
        {
          title: 'How long we keep it, and deleting it',
          paragraphs: [
            FULL_ACCOUNT_DELETION
              ? 'We keep your data while your account exists. You can permanently delete your account and all of its data at any time in Settings → Delete account. Reports already emailed to us and usage totals already counted are not removed automatically; write to us if you want a report you sent deleted.'
              : 'We keep your data while your account exists. Settings → Delete account deletes your sign-in and your private learning progress straight away. Your public profile, username, leaderboard entry and what you shared (posts, comments, stories, messages) are removed by the GrAte Apex Hub team on request: email theapexhub921@gmail.com before you delete. You can also turn off activity sharing on the Friends page.',
          ],
        },
        {
          title: 'Contact',
          paragraphs: ['To ask what we hold about you, correct it, have it deleted or object to how we use it, email theapexhub921@gmail.com.'],
        },
        {
          title: 'Changes',
          paragraphs: ['If we change this policy, we will update the date at the top of this page and, for bigger changes, tell you in What’s new.'],
        },
      ]}
    />
  );
}
