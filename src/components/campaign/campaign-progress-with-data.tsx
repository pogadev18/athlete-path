'use client'

import { CampaignProgress } from './campaing-progress'
import { CampaignProgressBarLoader } from './campaign-progress-bar-loader'
import { useCampaignProgress } from '@/hooks/use-campaign-progress'

type CampaignProgressWithDataProps = {
  campaignId: string
  totalNeeded: number
  camapaignRunning?: boolean
  daysRemaining?: number
  showNetAmount?: boolean
  isOnHomePage?: boolean
}

export function CampaignProgressWithData({
  campaignId,
  totalNeeded,
  camapaignRunning = true,
  showNetAmount = true,
  isOnHomePage = true
}: CampaignProgressWithDataProps) {
  // Use the enhanced hook with refresh capability
  const { data, isLoading, error } = useCampaignProgress(campaignId, totalNeeded, {
    enabled: camapaignRunning,
    refetchInterval: 300000,
    staleTime: 60000
  })

  if (isLoading && !data) {
    return <CampaignProgressBarLoader />
  }

  if (!data || error) {
    return <CampaignProgress progressPercentage={0} amountRaised={0} totalNeeded={totalNeeded} />
  }

  return (
    <CampaignProgress
      progressPercentage={data.progressPercentage || 0}
      amountRaised={data.amountRaised || 0}
      totalNeeded={totalNeeded}
      netAmountForAthlete={data.netAmountForAthlete}
      supporterCount={data.supporterCount}
      showNetAmount={showNetAmount}
      isOnHomePage={isOnHomePage}
    />
  )
}

/*
 I want you to help me to create a table inside my DB that will store data related to stripe payments.

 Right now, I am about to launch my website (AthletePath.pro) with a 1st campaigns and some more are coming soon.
 I want to store the data of the payments that are made by the users in the website. I want to store the following data:

 I dont' want to keep querying the stripe API to get the data of the payments.

 I want this table to be called something like "first_campaign_payments".

 Basically, the users cand visit my websites and donate to the athletes via Stripe.

 Once a stripe payment is made, I want to store the payments data in my DB.

 At this current stage of the app, I don't want to overcomplicate things. I just want to store in this table
 some eseeential data of the payments that are made by the users. So I want to keep it simple but effective.

 Also this table, will be used in future as a history of the first campaigns that are launched in the website.


 So, if you take a look at the first screenshot, you can see that we calculate the progress percentage of the campaign.
 Also, in the 2nd screenshot, you can see what I currently have in the stripe dashboard as metadata for my payments.

 So after each transaction, I want to store the following data in the "first_campaign_payments" table:
 - campaign_id
 - payment_intent_id
 - amount
 - athleteName
 - customer email
 - and I will add a checkbox on the stripe checkout screen to ask the user if they want to be subscribed to the newsletter.
   So I want to store this data as well in the table.


  We can use the stripe webhook to get all this data and store it in the table, but first we need to create the table.

  Before we start, I want show you the code that I had before this task. So before, I was using the stripe API to get the data of the payments,
  and to calculate the progress percentage of the campaign. Maybe some of this information can be useful for you.

  So before, I had this action that was used to calculate the progress percentage of the campaign. Keep this in mind,
  but for now let's just focus on creating the table in the DB.

  By the way, I use drizzle ORM to interact with the DB. So I want you to create the table using drizzle ORM.

  I will also paste you a schema.ts file that I have in the project, so you can see how the tables are created in the project.
  When creating the tables, keep in mind that the application currently has no subscriptions and users to login. All the tables
  that you see in the schema.ts file are for future use.

  So keep this table simple but effective, just for 1st campaings and no login or subscriptions.


*/
