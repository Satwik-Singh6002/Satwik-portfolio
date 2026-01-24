import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import type { User, Session } from '@supabase/supabase-js'
import type { Profile } from '../types'

interface AuthContextType {
    user: User | null
    profile: Profile | null
    session: Session | null
    loading: boolean
    login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>
    register: (userData: RegisterData) => Promise<{ success: boolean; message?: string }>
    logout: () => Promise<void>
    isAuthenticated: boolean
    isAdmin: boolean
}

interface RegisterData {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<Profile | null>(null)
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
            setUser(session?.user ?? null)
            if (session?.user) {
                fetchProfile(session.user.id)
            } else {
                setLoading(false)
            }
        })

        // Listen for auth state changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                setSession(session)
                setUser(session?.user ?? null)
                if (session?.user) {
                    await fetchProfile(session.user.id)
                } else {
                    setProfile(null)
                    setLoading(false)
                }
            }
        )

        return () => {
            subscription.unsubscribe()
        }
    }, [])

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single()

            if (error) {
                console.error('Error fetching profile:', error)
                setProfile(null)
            } else {
                setProfile(data as Profile)
            }
        } catch (error) {
            console.error('Failed to fetch profile:', error)
            setProfile(null)
        } finally {
            setLoading(false)
        }
    }

    const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                return { success: false, message: error.message }
            }

            if (data.user) {
                await fetchProfile(data.user.id)
            }

            return { success: true }
        } catch (error) {
            return { success: false, message: 'Login failed. Please try again.' }
        }
    }

    const register = async (userData: RegisterData): Promise<{ success: boolean; message?: string }> => {
        try {
            // Sign up the user
            const { data, error } = await supabase.auth.signUp({
                email: userData.email,
                password: userData.password,
                options: {
                    data: {
                        first_name: userData.firstName,
                        last_name: userData.lastName,
                        phone: userData.phone,
                    },
                },
            })

            if (error) {
                return { success: false, message: error.message }
            }

            if (data.user) {
                // Create profile in profiles table
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert({
                        id: data.user.id,
                        first_name: userData.firstName,
                        last_name: userData.lastName,
                        phone: userData.phone,
                        role: 'customer',
                        kyc_status: 'pending',
                        documents: [],
                    })

                if (profileError) {
                    console.error('Profile creation error:', profileError)
                    // Don't fail registration if profile creation fails
                    // It can be created later or handled by a database trigger
                }

                await fetchProfile(data.user.id)
            }

            return { success: true }
        } catch (error) {
            return { success: false, message: 'Registration failed. Please try again.' }
        }
    }

    const logout = async (): Promise<void> => {
        await supabase.auth.signOut()
        setUser(null)
        setProfile(null)
        setSession(null)
    }

    const value: AuthContextType = {
        user,
        profile,
        session,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: profile?.role === 'admin',
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
