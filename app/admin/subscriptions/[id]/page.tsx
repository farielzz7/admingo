"use client"

import { SubscriptionDetailTabs } from "@/components/subscriptions/subscription-detail-tabs"

export default function SubscriptionDetailPage({
  params,
}: {
  params: { id: string }
}) {
  // TODO: Fetch subscription data based on params.id
  return (
    <SubscriptionDetailTabs
      subscriptionId={params.id}
      planName="Professional"
      status="active"
      price={99}
      billingCycle="monthly"
      nextBillingDate={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)}
      autoRenewal={true}
      user={{
        name: "John Doe",
        email: "john@example.com",
      }}
    />
  )
}
