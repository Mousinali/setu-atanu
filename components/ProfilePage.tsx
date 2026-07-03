
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAccount } from '../contexts/AccountContext';

const ProfilePage: React.FC = () => {
    const { currentUser } = useAuth();
    const { currentAccount, updateAccount } = useAccount();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        companyName: '',
        phone: '',
    });

    useEffect(() => {
        if (currentAccount) {
            setFormData({
                name: currentAccount.name,
                companyName: currentAccount.companyName,
                phone: currentAccount.phone,
            });
        }
    }, [currentAccount]);

    if (!currentAccount || !currentUser) {
        return <div className="text-center p-8">Loading profile...</div>;
    }
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveChanges = () => {
        updateAccount(currentUser.id, formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        if (currentAccount) {
            setFormData({
                name: currentAccount.name,
                companyName: currentAccount.companyName,
                phone: currentAccount.phone,
            });
        }
        setIsEditing(false);
    };

    const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
        <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-mediumGray">{label}</dt>
            <dd className="mt-1 text-sm text-charcoal sm:col-span-2 sm:mt-0">{value || '-'}</dd>
        </div>
    );
    
     const EditRow: React.FC<{ label: string; name: keyof typeof formData; value: string }> = ({ label, name, value }) => (
        <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-center">
            <dt className="text-sm font-medium text-mediumGray">{label}</dt>
            <dd className="mt-1 sm:col-span-2 sm:mt-0">
                 <input
                    type="text"
                    name={name}
                    value={value}
                    onChange={handleInputChange}
                    className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus"
                />
            </dd>
        </div>
    );

    return (
        <div className="bg-offWhite p-6 sm:p-8 rounded-xl border border-softPinkBorder shadow-subtle max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-6 border-b border-softPinkBorder">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">My Profile</h2>
                    <p className="text-mediumGray mt-1">View and manage your personal and company information.</p>
                </div>
                {!isEditing ? (
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-4 rounded-lg text-sm transition-colors flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
                        Edit Profile
                    </button>
                ) : (
                    <div className="flex gap-3">
                         <button onClick={handleCancel} className="bg-offWhite text-vibrantPink font-semibold py-2 px-4 rounded-lg border border-lightRose hover:bg-lightRose text-sm">Cancel</button>
                         <button onClick={handleSaveChanges} className="bg-freshGreen hover:bg-darkerGreen text-offWhite font-bold py-2 px-4 rounded-lg text-sm">Save Changes</button>
                    </div>
                )}
            </div>

            <div className="divide-y divide-veryLightPink">
                {isEditing ? (
                    <>
                        <EditRow label="Full Name" name="name" value={formData.name} />
                        <EditRow label="Company Name" name="companyName" value={formData.companyName} />
                        <EditRow label="Phone Number" name="phone" value={formData.phone} />
                    </>
                ) : (
                    <>
                        <InfoRow label="Full Name" value={currentAccount.name} />
                        <InfoRow label="Company Name" value={currentAccount.companyName} />
                        <InfoRow label="Phone Number" value={currentAccount.phone} />
                    </>
                )}
                <InfoRow label="Email Address" value={currentAccount.email || ''} />
                <InfoRow label="Role" value={currentAccount.role} />
                <InfoRow label="Business Address" value={currentAccount.address} />
                <InfoRow label="GST Number" value={currentAccount.gst} />
                <InfoRow label="PAN Number" value={currentAccount.pan} />
            </div>
        </div>
    );
};

export default ProfilePage;
