import { createClientAsync } from "soap";

const SUBSCRIPTIONS_URL = process.env.SUBSCRIPTION_SERVICE_URL;
const API_KEY = process.env.SUBSCRIPTION_SERVICE_API_KEY;

async function getSubscriptions() {
  const client = await createClientAsync(SUBSCRIPTIONS_URL + "?wsdl");
  const result = await client.getSubscriptionAsync(
    {},
    {
      headers: {
        Authorization: "Bearer " + API_KEY,
      },
    }
  );
  return result[0];
}

async function acceptSubscription(creator_id: number, subscriber_id: number) {
  const client = await createClientAsync(SUBSCRIPTIONS_URL + "?wsdl");

  const result = await client.acceptSubscriptionAsync(
    {
      creator_id,
      subscriber_id,
    },
    {
      headers: {
        Authorization: "Bearer " + API_KEY,
      },
    }
  );
  return result[0];
}

async function rejectSubscription(creator_id: number, subscriber_id: number) {
  const client = await createClientAsync(SUBSCRIPTIONS_URL + "?wsdl");

  const result = await client.rejectSubscriptionAsync(
    {
      creator_id,
      subscriber_id,
    },
    {
      headers: {
        Authorization: "Bearer " + API_KEY,
      },
    }
  );
  return result[0];
}

async function getSubscriptionBySubscriberId(subscriber_id: number) {
  const client = await createClientAsync(SUBSCRIPTIONS_URL + "?wsdl");

  const result = await client.getSubscriptionBySubscriberIdAsync(
    {
      subscriber_id,
    },
    {
      headers: {
        Authorization: "Bearer " + API_KEY,
      },
    }
  );
  return result[0];
}

export default {
  getSubscriptions,
  acceptSubscription,
  rejectSubscription,
  getSubscriptionBySubscriberId,
};
