'use client';
import React from 'react';
import { InternalUserProfile } from './shared';

export default function Preview({ currentUser, displayUser }: any) {
  return (
        <div className="flex justify-center items-center py-12 w-full h-full">
          <InternalUserProfile onLogout={() => toast.info('Log Out sequence initiated.')} />
        </div>
      );
}