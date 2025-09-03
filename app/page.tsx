'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import Dashboard from './components/Dashboard';
import FrameContainer from './components/FrameContainer';
import { useAccount } from 'wagmi';

export default function Home() {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-dark via-purple-mid to-purple-light flex items-center justify-center p-4">
        <FrameContainer>
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-text-primary mb-4">
              Welcome to EventFlow
            </h1>
            
            <p className="text-text-secondary mb-8 max-w-md mx-auto">
              Collaborate seamlessly on your next event. Connect your wallet to start planning with friends on Base.
            </p>
            
            <div className="space-y-4">
              <Wallet>
                <ConnectWallet />
              </Wallet>
              
              <div className="text-sm text-text-secondary">
                Connect to create events, manage tasks, and collaborate with your team
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-6 rounded-lg">
                <div className="w-8 h-8 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-text-primary mb-2">Task Management</h3>
                <p className="text-sm text-text-secondary">Assign and track event tasks with your collaborators</p>
              </div>
              
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-lg">
                <div className="w-8 h-8 bg-primary/20 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-text-primary mb-2">Guest Management</h3>
                <p className="text-sm text-text-secondary">Send invites and track RSVPs in real-time</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/10 to-primary/10 p-6 rounded-lg">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-text-primary mb-2">Shared Hub</h3>
                <p className="text-sm text-text-secondary">Keep all event files and discussions in one place</p>
              </div>
            </div>
          </div>
        </FrameContainer>
      </div>
    );
  }

  return <Dashboard />;
}
