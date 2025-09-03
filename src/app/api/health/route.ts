import { NextRequest, NextResponse } from 'next/server'
import { database } from '@/db'
import { users, campaigns, campaignPayments } from '@/db/schema'
import { eq, and, sql, gte } from 'drizzle-orm'
import { env } from '@/env'

interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy'
  timestamp: string
  version: string
  uptime: number
  checks: {
    database: HealthCheck
    athletes: HealthCheck
    campaigns: HealthCheck
    payments: HealthCheck
  }
  summary: {
    totalIssues: number
    criticalIssues: number
    warnings: number
  }
}

interface HealthCheck {
  status: 'pass' | 'warn' | 'fail'
  responseTime: number
  details?: any
  error?: string
}

const startTime = Date.now()

async function checkDatabase(): Promise<HealthCheck> {
  const start = Date.now()
  try {
    // Test basic database connection
    await database.execute(sql`SELECT 1 as test`)
    const responseTime = Date.now() - start
    
    if (responseTime > 1000) {
      return {
        status: 'warn',
        responseTime,
        details: { message: 'Database response time is slow', threshold: '1000ms' }
      }
    }
    
    return {
      status: 'pass',
      responseTime,
      details: { connection: 'healthy' }
    }
  } catch (error) {
    return {
      status: 'fail',
      responseTime: Date.now() - start,
      error: error instanceof Error ? error.message : 'Database connection failed'
    }
  }
}

async function checkAthletes(): Promise<HealthCheck> {
  const start = Date.now()
  try {
    // Check athletes display functionality
    const [totalAthletes, approvedAthletes, athletesWithMedia] = await Promise.all([
      // Total athletes count
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(users)
        .where(eq(users.role, 'athlete')),
      
      // Approved athletes count
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(users)
        .where(and(
          eq(users.role, 'athlete'), 
          eq(users.profileStatus, 'approved')
        )),
      
      // Athletes with profile images
      database
        .select({ count: sql<number>`COUNT(DISTINCT ap_user.id)` })
        .from(users)
        .leftJoin(sql`ap_athlete_media am`, sql`am."userId" = ap_user.id AND am.type = 'photo' AND am.upload_status = 'completed'`)
        .where(and(
          eq(users.role, 'athlete'),
          eq(users.profileStatus, 'approved')
        ))
    ])

    const responseTime = Date.now() - start
    const totalCount = totalAthletes[0]?.count || 0
    const approvedCount = approvedAthletes[0]?.count || 0
    const withMediaCount = athletesWithMedia[0]?.count || 0
    
    const approvalRate = totalCount > 0 ? (approvedCount / totalCount) * 100 : 0
    const mediaRate = approvedCount > 0 ? (withMediaCount / approvedCount) * 100 : 0
    
    let status: 'pass' | 'warn' | 'fail' = 'pass'
    const issues = []
    
    if (approvedCount === 0) {
      status = 'fail'
      issues.push('No approved athletes found')
    } else if (approvedCount < 5) {
      status = 'warn'
      issues.push('Low number of approved athletes')
    }
    
    if (mediaRate < 50 && status === 'pass') {
      status = 'warn'
      issues.push('Less than 50% of athletes have profile images')
    }
    
    if (responseTime > 500 && status === 'pass') {
      status = 'warn'
      issues.push('Slow athletes query response time')
    }
    
    return {
      status,
      responseTime,
      details: {
        totalAthletes: totalCount,
        approvedAthletes: approvedCount,
        athletesWithMedia: withMediaCount,
        approvalRate: Math.round(approvalRate),
        mediaRate: Math.round(mediaRate),
        issues: issues.length > 0 ? issues : undefined
      }
    }
  } catch (error) {
    return {
      status: 'fail',
      responseTime: Date.now() - start,
      error: error instanceof Error ? error.message : 'Athletes check failed'
    }
  }
}

async function checkCampaigns(): Promise<HealthCheck> {
  const start = Date.now()
  try {
    // Check campaign functionality
    const [activeCampaigns, pendingCampaigns, recentCampaigns] = await Promise.all([
      // Active campaigns count
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(campaigns)
        .where(and(
          eq(campaigns.status, 'active'),
          eq(campaigns.isRunning, true)
        )),
      
      // Pending approval campaigns
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(campaigns)
        .where(eq(campaigns.status, 'pending_approval')),
      
      // Campaigns created in last 30 days
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(campaigns)
        .where(gte(campaigns.createdAt, sql`NOW() - INTERVAL '30 days'`))
    ])

    const responseTime = Date.now() - start
    const activeCount = activeCampaigns[0]?.count || 0
    const pendingCount = pendingCampaigns[0]?.count || 0
    const recentCount = recentCampaigns[0]?.count || 0
    
    let status: 'pass' | 'warn' | 'fail' = 'pass'
    const issues = []
    
    if (activeCount === 0) {
      status = 'warn'
      issues.push('No active campaigns running')
    }
    
    if (pendingCount > 10 && status === 'pass') {
      status = 'warn'
      issues.push('High number of campaigns pending approval')
    }
    
    if (recentCount === 0 && status === 'pass') {
      status = 'warn'
      issues.push('No campaigns created in the last 30 days')
    }
    
    if (responseTime > 500 && status === 'pass') {
      status = 'warn'
      issues.push('Slow campaigns query response time')
    }
    
    return {
      status,
      responseTime,
      details: {
        activeCampaigns: activeCount,
        pendingCampaigns: pendingCount,
        recentCampaigns: recentCount,
        issues: issues.length > 0 ? issues : undefined
      }
    }
  } catch (error) {
    return {
      status: 'fail',
      responseTime: Date.now() - start,
      error: error instanceof Error ? error.message : 'Campaigns check failed'
    }
  }
}

async function checkPayments(): Promise<HealthCheck> {
  const start = Date.now()
  try {
    // Check payment processing functionality
    const [totalPayments, recentPayments, paymentStats] = await Promise.all([
      // Total payments count
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(campaignPayments),
      
      // Payments in last 24 hours
      database
        .select({ count: sql<number>`COUNT(*)` })
        .from(campaignPayments)
        .where(gte(campaignPayments.createdAt, sql`NOW() - INTERVAL '24 hours'`)),
      
      // Payment statistics
      database
        .select({
          totalAmountCents: sql<number>`COALESCE(SUM(amount_cents), 0)`,
          avgAmountCents: sql<number>`COALESCE(AVG(amount_cents), 0)`,
          uniqueSupporters: sql<number>`COUNT(DISTINCT customer_email)`
        })
        .from(campaignPayments)
        .where(gte(campaignPayments.createdAt, sql`NOW() - INTERVAL '30 days'`))
    ])

    const responseTime = Date.now() - start
    const totalCount = totalPayments[0]?.count || 0
    const recentCount = recentPayments[0]?.count || 0
    const stats = paymentStats[0] || { totalAmountCents: 0, avgAmountCents: 0, uniqueSupporters: 0 }
    
    let status: 'pass' | 'warn' | 'fail' = 'pass'
    const issues = []
    
    if (totalCount === 0) {
      status = 'warn'
      issues.push('No payments recorded yet')
    }
    
    if (recentCount === 0 && totalCount > 0 && status === 'pass') {
      status = 'warn'
      issues.push('No recent payments in the last 24 hours')
    }
    
    if (responseTime > 500 && status === 'pass') {
      status = 'warn'
      issues.push('Slow payments query response time')
    }
    
    return {
      status,
      responseTime,
      details: {
        totalPayments: totalCount,
        recentPayments: recentCount,
        monthlyStats: {
          totalAmountEUR: Math.round(stats.totalAmountCents / 100),
          averageAmountEUR: Math.round(stats.avgAmountCents / 100),
          uniqueSupporters: stats.uniqueSupporters
        },
        issues: issues.length > 0 ? issues : undefined
      }
    }
  } catch (error) {
    return {
      status: 'fail',
      responseTime: Date.now() - start,
      error: error instanceof Error ? error.message : 'Payments check failed'
    }
  }
}

function isAuthorized(request: NextRequest): boolean {
  const adminSecretPath = env.ADMIN_SECRET_PATH
  
  if (!adminSecretPath) {
    console.warn('ADMIN_SECRET_PATH environment variable is not configured')
    return false
  }
  
  // Check Authorization header for Bearer token
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7)
    return token === adminSecretPath
  }
  
  // Check query parameter as fallback
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')
  
  return token === adminSecretPath
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const healthCheckStart = Date.now()
  
  // Authentication check
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { 
        error: 'Unauthorized', 
        message: 'Valid admin token required',
        timestamp: new Date().toISOString()
      }, 
      { 
        status: 401,
        headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' }
      }
    )
  }
  
  try {
    // Run all health checks in parallel for better performance
    const [dbCheck, athletesCheck, campaignsCheck, paymentsCheck] = await Promise.all([
      checkDatabase(),
      checkAthletes(), 
      checkCampaigns(),
      checkPayments()
    ])

    // Calculate overall health status
    const checks = [dbCheck, athletesCheck, campaignsCheck, paymentsCheck]
    const failedChecks = checks.filter(c => c.status === 'fail').length
    const warnChecks = checks.filter(c => c.status === 'warn').length
    
    let overallStatus: 'healthy' | 'degraded' | 'unhealthy'
    if (failedChecks > 0) {
      overallStatus = 'unhealthy'
    } else if (warnChecks > 0) {
      overallStatus = 'degraded'
    } else {
      overallStatus = 'healthy'
    }

    const healthResult: HealthCheckResult = {
      status: overallStatus,
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      uptime: Math.floor((Date.now() - startTime) / 1000),
      checks: {
        database: dbCheck,
        athletes: athletesCheck,
        campaigns: campaignsCheck,
        payments: paymentsCheck
      },
      summary: {
        totalIssues: failedChecks + warnChecks,
        criticalIssues: failedChecks,
        warnings: warnChecks
      }
    }

    // Set appropriate HTTP status code based on health
    let httpStatus = 200
    if (overallStatus === 'degraded') httpStatus = 200 // Still OK but with warnings
    if (overallStatus === 'unhealthy') httpStatus = 503 // Service unavailable

    // Add response time header
    const totalResponseTime = Date.now() - healthCheckStart
    const headers = new Headers()
    headers.set('X-Response-Time', `${totalResponseTime}ms`)
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
    
    return NextResponse.json(healthResult, { 
      status: httpStatus,
      headers 
    })

  } catch (error) {
    // Fallback error response
    const errorResult: HealthCheckResult = {
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      uptime: Math.floor((Date.now() - startTime) / 1000),
      checks: {
        database: { status: 'fail', responseTime: 0, error: 'Health check failed' },
        athletes: { status: 'fail', responseTime: 0, error: 'Health check failed' },
        campaigns: { status: 'fail', responseTime: 0, error: 'Health check failed' },
        payments: { status: 'fail', responseTime: 0, error: 'Health check failed' }
      },
      summary: {
        totalIssues: 4,
        criticalIssues: 4,
        warnings: 0
      }
    }

    return NextResponse.json(errorResult, { 
      status: 503,
      headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' }
    })
  }
}