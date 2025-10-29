"""
Simple MQTT simulator that subscribes to the same IoT topic and prints messages.
Requires AWS IoT Core endpoint, region and Cognito credentials or device certs.

This example shows a minimal way to use paho-mqtt with a signed websocket URL.
It will read environment variables and connect to the same topic the frontend uses.

Install required packages:
    pip install paho-mqtt requests boto3

Usage (example):
    export REACT_APP_MQTT_ENDPOINT="wss://a3a6bcyydw1uzn-ats.iot.ap-south-1.amazonaws.com/mqtt"
    python simulator.py

Note: For production-grade authenticated websocket connections you'd want to sign
the URL using AWS SigV4 like the frontend does. For convenience this script can
connect via plain MQTT to a broker if you have device certs.
"""

import os
import ssl
import time
import json
import urllib.parse

import paho.mqtt.client as mqtt

TOPIC = 'pump/status'
ENDPOINT = os.environ.get('REACT_APP_MQTT_ENDPOINT')

if not ENDPOINT:
    print('REACT_APP_MQTT_ENDPOINT not set. Copy from .env or export it.')
    raise SystemExit(1)

# Note: paho-mqtt doesn't support browser-style signed WebSocket URLs with SigV4
# out of the box. If you want to use the same signed URL flow as the frontend,
# you'd need to replicate the SigV4 signing steps in Python and append the
# X-Amz-Security-Token parameter for temporary credentials.

# For a simple local simulator, attempt an insecure WebSocket connection (may fail)
parsed = urllib.parse.urlparse(ENDPOINT)
host = parsed.hostname
port = parsed.port or (443 if parsed.scheme == 'wss' else 80)
use_tls = parsed.scheme == 'wss'

client = mqtt.Client(transport='websockets')

if use_tls:
    client.tls_set(cert_reqs=ssl.CERT_NONE)
    client.tls_insecure_set(True)


def on_connect(c, userdata, flags, rc):
    print('Connected with result code', rc)
    c.subscribe(TOPIC)


def on_message(c, userdata, msg):
    print('Message on', msg.topic, '->', msg.payload.decode())


client.on_connect = on_connect
client.on_message = on_message

print('Connecting to', host, port, 'topic', TOPIC)
client.connect(host, port)
client.loop_start()

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print('Stopping')
    client.loop_stop()
    client.disconnect()
