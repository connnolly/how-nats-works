import { SectionHeader } from "@/components/SectionHeader";
import { TerminalBox, TerminalLine } from "@/components/TerminalBox";
import { InfoCard } from "@/components/InfoCard";
import { RequestReplyDiagram } from "@/components/RequestReplyDiagram";
import { QueueGroupDiagram } from "@/components/QueueGroupDiagram";
import { NestedDiagram } from "@/components/NestedDiagram";
import { WildcardMatcher } from "@/components/WildcardMatcher";
import { ClusterRoutingDiagram } from "@/components/ClusterRoutingDiagram";
import { WhenToUseWhat } from "@/components/WhenToUseWhat";
import { InfrastructureComparison } from "@/components/InfrastructureComparison";
import { ManyToManyDiagram } from "@/components/ManyToManyDiagram";
import { PassiveObserverDemo } from "@/components/PassiveObserverDemo";
import { TemporalDecouplingDemo } from "@/components/TemporalDecouplingDemo";
import { JetStreamDiagram } from "@/components/JetStreamDiagram";
import { KVStoreDemo } from "@/components/KVStoreDemo";
import { PageWrapper } from "@/components/PageWrapper";
import { WhyItMatters } from "@/components/WhyItMatters";
import { SmartLink } from "@/components/SmartLink";
import { Footnote } from "@/components/Footnote";
import { RevealSection } from "@/components/RevealSection";
import { ScrollNav } from "@/components/ScrollNav";

const SECTIONS = [
  { id: "intro", number: "00" },
  { id: "replaces", number: "01" },
  { id: "wire-protocol", number: "02" },
  { id: "subjects", number: "03" },
  { id: "many-to-many", number: "04" },
  { id: "pubsub", number: "05" },
  { id: "request-reply", number: "06" },
  { id: "queue-groups", number: "07" },
  { id: "connections", number: "08" },
  { id: "security", number: "09" },
  { id: "clustering", number: "10" },
  { id: "jetstream", number: "11" },
  { id: "data-stores", number: "12" },
  { id: "summary", number: "13" },
];

export default function Home() {
  return (
    <PageWrapper>
    <ScrollNav sections={SECTIONS} />
    <main className="min-h-screen px-6 py-12 md:py-20">
      <div className="max-w-2xl mx-auto space-y-24">
        {/* Section 00: Intro */}
        <RevealSection>
        <section>
          <SectionHeader number="00" title="How NATS Works" id="intro" />
          <p className="mt-4 text-white text-lg">
            The real-time communication fabric for distributed applications
          </p>
          <p className="mt-6 text-gray-500">
            Building distributed systems usually means assembling a stack:
            service mesh for discovery, load balancer for routing, message
            broker for async, cache for state. Five systems to install,
            configure, and keep running.
          </p>
          <p className="mt-4 text-gray-500">
            NATS takes a different approach. Instead of bolting together
            specialized tools, it provides a single infrastructure layer built
            on three core principles:
          </p>

          {/* Three Principles */}
          <div className="mt-6 grid gap-4">
            <div className="border border-[#4ade80] rounded-lg p-4 bg-[#4ade80]/5">
              <div className="text-[#4ade80] font-medium mb-1">
                Location Independence
              </div>
              <p className="text-sm text-gray-400">
                Services subscribe to subjects, not endpoints. No service
                discovery, no load balancer config, no DNS games. Connect
                anywhere, reach everywhere.
              </p>
            </div>
            <div className="border border-[#60a5fa] rounded-lg p-4 bg-[#60a5fa]/5">
              <div className="text-[#60a5fa] font-medium mb-1">
                M:N Communication
              </div>
              <p className="text-sm text-gray-400">
                Many-to-many by default. Unlike HTTP&apos;s point-to-point model,
                any publisher can reach any number of subscribers. Add an audit
                service? Just subscribe—zero changes to producers.
              </p>
            </div>
            <div className="border border-[#fbbf24] rounded-lg p-4 bg-[#fbbf24]/5">
              <div className="text-[#fbbf24] font-medium mb-1">
                Async-First
              </div>
              <p className="text-sm text-gray-400">
                Spatial decoupling (publishers don&apos;t know subscribers) plus
                temporal decoupling (publish now, consume later). Systems stay
                resilient when components fail.
              </p>
            </div>
          </div>

          <p className="mt-6 text-gray-500">
            This guide explains NATS from the wire protocol up—so you understand
            not just how to use it, but why it works the way it does.
          </p>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 01: What NATS Replaces */}
        <RevealSection>
        <section>
          <SectionHeader
            number="01"
            title="What NATS Replaces"
            id="replaces"
          />
          <p className="mt-4 text-white text-lg">One system instead of five.</p>
          <p className="mt-4 text-gray-500">
            Most microservice architectures require a service mesh for
            discovery, a load balancer for routing, a message broker for async
            communication, and often a cache for shared state. Each system has
            its own operational burden.
          </p>

          <div className="mt-6">
            <InfrastructureComparison />
          </div>

          <WhyItMatters>
            Fewer moving parts means fewer failure modes. One system to
            monitor, one set of skills to learn, one thing to upgrade.
            Complexity has a cost—NATS minimizes it.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 02: The Wire Protocol */}
        <RevealSection>
        <section>
          <SectionHeader
            number="02"
            title="The Wire Protocol"
            id="wire-protocol"
          />
          <p className="mt-4 text-white text-lg">NATS is just text over TCP.<Footnote>Unlike Kafka&apos;s binary protocol or gRPC&apos;s HTTP/2 framing, you can debug NATS with telnet.</Footnote></p>
          <p className="mt-4 text-gray-500">
            No binary encoding. No schema negotiation. No protobuf compilation
            step. Connect to a NATS server and it sends you a JSON blob with
            server info. That&apos;s it—you&apos;re connected.
          </p>

          <TerminalBox className="mt-6">
            <TerminalLine prompt="$" command="telnet demo.nats.io 4222" />
            <TerminalLine output="Trying 35.192.141.142..." />
            <TerminalLine output="Connected to demo.nats.io." />
            <TerminalLine output='INFO {"server_id":"NDYX...","version":"2.10.24",...}' />
          </TerminalBox>

          <p className="mt-6 text-gray-500">
            Subscribe, publish, receive—all human-readable text commands:
          </p>

          <TerminalBox className="mt-6">
            <TerminalLine prompt="" command="SUB greetings 1" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine prompt="" command="PUB greetings 5" />
            <TerminalLine prompt="" command="hello" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine output="MSG greetings 1 5" />
            <TerminalLine output="hello" />
          </TerminalBox>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "INFO",
                  content: (
                    <p>
                      Sent by server on connect. Contains server_id, version,
                      max_payload, and cluster information.
                    </p>
                  ),
                },
                {
                  title: "CONNECT",
                  content: (
                    <p>
                      Sent by client after INFO. Contains auth credentials,
                      client name, protocol version, and options.
                    </p>
                  ),
                },
                {
                  title: "PUB",
                  content: (
                    <p>
                      Publish a message. Format:{" "}
                      <code className="text-[#4ade80]">
                        PUB subject [reply-to] bytes\r\npayload
                      </code>
                    </p>
                  ),
                },
                {
                  title: "SUB",
                  content: (
                    <p>
                      Subscribe to a subject. Format:{" "}
                      <code className="text-[#4ade80]">
                        SUB subject [queue] sid
                      </code>
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Unlike Kafka&apos;s binary protocol or gRPC&apos;s compiled stubs, you can
            debug NATS with netcat. Write a client in any language in an
            afternoon. When production breaks at 3am, &quot;telnet-able&quot; is a
            feature.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 03: Subjects & Wildcards */}
        <RevealSection>
        <section>
          <SectionHeader
            number="03"
            title="Subjects & Wildcards"
            id="subjects"
          />
          <p className="mt-4 text-white text-lg">Subjects are just strings. No configuration required.</p>
          <p className="mt-4 text-gray-500">
            Unlike Kafka topics or RabbitMQ exchanges, NATS subjects don&apos;t need
            to be pre-created. No admin CLI, no partition count, no replication
            factor. Publish to{" "}
            <code className="text-[#4ade80]">orders.us.east</code> and it exists.
          </p>

          <p className="mt-4 text-gray-500">
            The dot separator creates a natural hierarchy, and wildcards let
            subscribers listen to multiple subjects at once:
          </p>

          <div className="mt-6">
            <WildcardMatcher />
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Single-token wildcard: *",
                  content: (
                    <div>
                      <p className="mb-2">
                        Matches exactly one token in that position.
                      </p>
                      <code className="text-[#4ade80]">orders.*.east</code>
                      <span className="text-gray-500"> → matches </span>
                      <code>orders.us.east</code>
                      <span className="text-gray-500">, </span>
                      <code>orders.eu.east</code>
                    </div>
                  ),
                },
                {
                  title: "Multi-token wildcard: >",
                  content: (
                    <div>
                      <p className="mb-2">
                        Matches one or more tokens. Must be last.
                      </p>
                      <code className="text-[#4ade80]">orders.&gt;</code>
                      <span className="text-gray-500"> → matches </span>
                      <code>orders.us</code>
                      <span className="text-gray-500">, </span>
                      <code>orders.us.east</code>
                      <span className="text-gray-500">, etc.</span>
                    </div>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            In Kafka, adding a new event type means creating a topic,
            configuring partitions, updating consumer groups. In NATS, you
            just publish. Your messaging adapts to your code, not the other
            way around.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 04: M:N Communication */}
        <RevealSection>
        <section>
          <SectionHeader
            number="04"
            title="M:N Communication"
            id="many-to-many"
          />
          <p className="mt-4 text-white text-lg">Many-to-many, not point-to-point.</p>
          <p className="mt-4 text-gray-500">
            HTTP and gRPC are fundamentally 1:1. Service A calls Service B. To
            add observability, you modify A. To add another consumer, you modify
            A again. Every new subscriber requires producer changes.
          </p>
          <p className="mt-4 text-gray-500">
            NATS inverts this. Publishers send to subjects. Any number of
            subscribers can listen. Adding a new consumer is a one-line change
            in the consumer—publishers don&apos;t even know.
          </p>

          <div className="mt-6">
            <ManyToManyDiagram />
          </div>

          <WhyItMatters>
            In HTTP-land, adding audit logging means updating every service.
            With NATS, deploy an audit subscriber that listens to{" "}
            <code className="text-[#4ade80]">&gt;</code> (everything). Zero
            coordination, zero producer changes, instant visibility.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 05: Publish & Subscribe */}
        <RevealSection>
        <section>
          <SectionHeader
            number="05"
            title="Publish & Subscribe"
            id="pubsub"
          />
          <p className="mt-4 text-white text-lg">Fire-and-forget at the speed of TCP.</p>
          <p className="mt-4 text-gray-500">
            Publish a message and NATS delivers it to all matching subscribers
            immediately. No disk writes. No acknowledgments. No broker
            consensus. Just memory-to-memory transfer.
          </p>

          <div className="mt-6">
            <PassiveObserverDemo />
          </div>

          <p className="mt-6 text-gray-500">
            This is <strong className="text-white">at-most-once delivery</strong>—and
            that&apos;s a deliberate design choice, not a limitation.
          </p>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Why at-most-once?",
                  content: (
                    <p>
                      For real-time data—telemetry, metrics, live updates—you want
                      the latest value, not a queue of stale ones. Last week&apos;s
                      CPU reading doesn&apos;t help you debug today&apos;s outage.
                    </p>
                  ),
                },
                {
                  title: "No redelivery storms",
                  content: (
                    <p>
                      When Kafka consumers crash, they replay from the last
                      offset—sometimes thousands of messages. NATS Core doesn&apos;t
                      pile up. The system stays stable under failure.
                    </p>
                  ),
                },
                {
                  title: "When you need guarantees",
                  content: (
                    <p>
                      Financial transactions? Order processing? That&apos;s what
                      JetStream is for. Same protocol, persistence when you need
                      it, speed when you don&apos;t.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Most messages don&apos;t need Kafka-level guarantees. By making
            simple pub/sub the default, NATS keeps 90% of your traffic
            blazing fast. Save the heavyweight machinery for the 10% that
            needs it.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 06: Request & Reply */}
        <RevealSection>
        <section>
          <SectionHeader
            number="06"
            title="Request & Reply"
            id="request-reply"
          />
          <p className="mt-4 text-white text-lg">RPC without the service mesh.</p>
          <p className="mt-4 text-gray-500">
            Need a response? NATS creates a unique inbox subject for each request.
            Responders publish to that inbox, and only you receive the reply.
            No sidecars, no Envoy config, no Istio—just pub/sub with a clever
            addressing trick.
          </p>

          <div className="mt-6">
            <RequestReplyDiagram />
          </div>

          <TerminalBox className="mt-6">
            <TerminalLine prompt="" command="SUB _INBOX.abc123 1" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine prompt="" command="PUB service.echo _INBOX.abc123 5" />
            <TerminalLine prompt="" command="hello" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine output="MSG _INBOX.abc123 1 5" />
            <TerminalLine output="HELLO" />
          </TerminalBox>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Scatter-Gather",
                  content: (
                    <p>
                      Send one request, collect multiple replies. Find the
                      fastest responder, aggregate results from shards, or
                      implement distributed search.
                    </p>
                  ),
                },
                {
                  title: "Built-in timeouts",
                  content: (
                    <p>
                      No response? The request times out cleanly. Unlike HTTP
                      hanging connections, failed services don&apos;t cascade into
                      client-side thread exhaustion.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            gRPC needs protobuf schemas, generated stubs, and often a
            service mesh for load balancing. NATS request/reply gives you
            RPC semantics with zero ceremony. Services just subscribe to
            their name and respond.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 07: Queue Groups */}
        <RevealSection>
        <section>
          <SectionHeader number="07" title="Queue Groups" id="queue-groups" />
          <p className="mt-4 text-white text-lg">Scaling without Kubernetes.</p>
          <p className="mt-4 text-gray-500">
            Add a queue group name to your subscription and NATS distributes
            messages across all subscribers in that group. Each message goes to
            exactly one subscriber. No consumer group coordinator, no partition
            rebalancing, no ZooKeeper.
          </p>

          <div className="mt-6">
            <QueueGroupDiagram />
          </div>

          <TerminalBox className="mt-6">
            <TerminalLine prompt="" command="SUB orders workers 1" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine prompt="" command="SUB orders workers 2" />
            <TerminalLine output="+OK" highlight="green" />
            <TerminalLine prompt="" command="SUB orders workers 3" />
            <TerminalLine output="+OK" highlight="green" />
          </TerminalBox>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "No coordinator",
                  content: (
                    <p>
                      Unlike Kafka consumer groups that need a group coordinator,
                      NATS workers are completely independent. No leader election,
                      no distributed state, no split-brain scenarios.
                    </p>
                  ),
                },
                {
                  title: "Instant scaling",
                  content: (
                    <p>
                      Kafka partition rebalancing can pause consumption for
                      minutes. NATS? Start a new worker, it gets messages
                      immediately. Stop one, others pick up instantly. No
                      rebalancing delay.
                    </p>
                  ),
                },
                {
                  title: "Mix with fan-out",
                  content: (
                    <p>
                      Queue groups and regular subscribers coexist. Load balance
                      to workers while simultaneously fanning out to monitoring
                      and analytics—same subject, different delivery patterns.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            In Kafka, scaling consumers means adding partitions (disruptive)
            or staying within partition count limits. NATS queue groups
            scale from 1 to 1000 workers with zero configuration changes.
            Just start more processes.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 08: Connections Under the Hood */}
        <RevealSection>
        <section>
          <SectionHeader
            number="08"
            title="Connections Under the Hood"
            id="connections"
          />
          <p className="mt-4 text-white text-lg">TCP wasn&apos;t built for this.</p>
          <p className="mt-4 text-gray-500">
            TCP&apos;s helpful features—infinite retransmission, congestion
            control—become liabilities at millions of messages per second. A
            slow consumer backs up buffers, triggers flow control, and
            eventually stalls publishers.
          </p>

          <p className="mt-4 text-gray-500">
            NATS adds application-level controls that complement TCP instead of
            fighting it:
          </p>

          <div className="mt-6">
            <NestedDiagram
              variant="nested"
              title="Connection Anatomy"
              layers={[
                { label: "Application", examples: "your code", color: "#4ade80" },
                {
                  label: "Write Buffer",
                  examples: "64MB default, controlled flush",
                  color: "#fbbf24",
                },
                {
                  label: "Socket Buffer",
                  examples: "kernel managed",
                  color: "#60a5fa",
                },
                {
                  label: "TCP Stack",
                  examples: "retransmission, congestion",
                  color: "#a78bfa",
                },
              ]}
            />
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Write Deadlines",
                  content: (
                    <p>
                      If writes stall for more than{" "}
                      <code className="text-[#4ade80]">write_deadline</code>{" "}
                      (default 10s), the connection closes. One slow consumer
                      can&apos;t back up the entire server.
                    </p>
                  ),
                },
                {
                  title: "Ping/Pong Liveness",
                  content: (
                    <p>
                      NATS detects dead connections in seconds, not the minutes
                      TCP keepalives take. Resources are freed immediately when
                      clients disappear.
                    </p>
                  ),
                },
                {
                  title: "Slow Consumer Protection",
                  content: (
                    <p>
                      When a client can&apos;t keep up, NATS disconnects it rather
                      than letting backpressure cascade. The system protects
                      itself.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Kafka&apos;s back-pressure model lets slow consumers affect
            producers. NATS takes the opposite approach: misbehaving clients
            get disconnected before they can hurt the system. Fast-path
            stays fast.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 09: Security */}
        <RevealSection>
        <section>
          <SectionHeader number="09" title="Security" id="security" />
          <p className="mt-4 text-white text-lg">Secure by default, decentralized by design.</p>
          <p className="mt-4 text-gray-500">
            TLS encryption is a flag away. Authentication supports everything
            from simple tokens to public-key cryptography. And unlike
            centralized auth databases, NATS can verify credentials without
            hitting any external system.
          </p>

          <div className="mt-6 border border-[#333] rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-2">AUTH METHODS</div>
            <div className="flex flex-wrap gap-2">
              {["Token", "Username/Password", "NKeys", "JWT"].map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 border border-[#333] rounded text-sm hover:border-[#4ade80] cursor-default transition-colors"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "NKeys",
                  content: (
                    <p>
                      Ed25519 key pairs. The server stores only public keys—
                      private keys never leave the client. Unlike password
                      databases, there&apos;s nothing valuable to steal.
                    </p>
                  ),
                },
                {
                  title: "Decentralized JWT",
                  content: (
                    <p>
                      Account operators issue credentials without touching server
                      config. Add users, revoke access, change permissions—no
                      server restart, no config file edits.
                    </p>
                  ),
                },
                {
                  title: "Account Isolation",
                  content: (
                    <p>
                      Multi-tenant by design. Messages in one account are invisible
                      to others. Share specific subjects between accounts with
                      explicit exports/imports—nothing leaks by accident.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            RabbitMQ and Kafka need external auth systems for production.
            NATS bakes multi-tenancy into the protocol. Onboard new customers
            without server changes. Revoke access instantly. Keep tenants
            isolated without running separate clusters.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 10: Clustering */}
        <RevealSection>
        <section>
          <SectionHeader number="10" title="Clustering" id="clustering" />
          <p className="mt-4 text-white text-lg">Connect anywhere, reach everywhere.</p>
          <p className="mt-4 text-gray-500">
            NATS servers form clusters automatically. Publish to any server,
            subscribers on any other server receive it. Your code doesn&apos;t
            change whether subscribers are local, in another region, or on the
            edge—the network figures it out.
          </p>

          <div className="mt-6">
            <ClusterRoutingDiagram />
          </div>

          <div className="mt-6">
            <NestedDiagram
              variant="stacked"
              title="Topology Layers"
              layers={[
                {
                  label: "Supercluster",
                  examples: "gateways between regions",
                  color: "#f472b6",
                },
                {
                  label: "Cluster",
                  examples: "full-mesh routes within region",
                  color: "#4ade80",
                },
                {
                  label: "Leaf Node",
                  examples: "edge, IoT, restricted networks",
                  color: "#fbbf24",
                },
              ]}
            />
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Interest-Based Routing",
                  content: (
                    <p>
                      Messages only flow where subscribers exist. Unlike Kafka&apos;s
                      partition replication, NATS doesn&apos;t copy data to regions
                      with no listeners. Bandwidth is automatically optimized.
                    </p>
                  ),
                },
                {
                  title: "Leaf Nodes for Edge",
                  content: (
                    <p>
                      A 20MB binary that runs on a Raspberry Pi. Extend NATS to
                      factories, stores, vehicles—anywhere with intermittent
                      connectivity. Messages queue locally during outages.
                    </p>
                  ),
                },
                {
                  title: "Transparent Failover",
                  content: (
                    <p>
                      Clients connect to multiple servers and failover
                      automatically. No application changes, no connection
                      pooling libraries, no retry logic to write.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Kafka needs MirrorMaker for cross-region replication. RabbitMQ
            federation requires careful queue configuration. NATS clustering
            is declarative—list your servers and they form a mesh. Location
            independence isn&apos;t a feature, it&apos;s the architecture.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 11: JetStream */}
        <RevealSection>
        <section>
          <SectionHeader number="11" title="JetStream" id="jetstream" />
          <p className="mt-4 text-white text-lg">Persistence when you need it. Speed when you don&apos;t.</p>
          <p className="mt-4 text-gray-500">
            JetStream adds persistence on top of Core NATS. Same protocol, same
            subjects—but messages are stored and can be replayed. This enables
            temporal decoupling: publish now, consume later.
          </p>

          <div className="mt-6">
            <JetStreamDiagram />
          </div>

          <p className="mt-6 text-gray-500">
            Subscribers can go offline, come back, and catch up on missed
            messages automatically:
          </p>

          <div className="mt-6">
            <TemporalDecouplingDemo />
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Streams",
                  content: (
                    <p>
                      Append-only logs capturing messages on subjects. Configure
                      retention by time, count, or size. Replay from any point—
                      perfect for event sourcing.
                    </p>
                  ),
                },
                {
                  title: "Consumers",
                  content: (
                    <p>
                      Cursors into streams that track delivery progress. Durable
                      consumers survive restarts. Multiple consumers read the
                      same stream independently—no partition limits.
                    </p>
                  ),
                },
                {
                  title: "Acknowledgments",
                  content: (
                    <p>
                      Messages redeliver until acknowledged. If a consumer
                      crashes, pending messages are sent again. At-least-once
                      delivery guaranteed.
                    </p>
                  ),
                },
                {
                  title: "Exactly-Once",
                  content: (
                    <p>
                      Combine message deduplication (idempotent publishing) with
                      double-ack consumers. When it matters, NATS delivers every
                      message exactly once.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Kafka forces you to choose persistence upfront. NATS lets you
            mix: telemetry over Core NATS (fast, ephemeral), orders through
            JetStream (durable, guaranteed). One system, right tool for each
            job.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 12: Built-in Data Stores */}
        <RevealSection>
        <section>
          <SectionHeader
            number="12"
            title="Built-in Data Stores"
            id="data-stores"
          />
          <p className="mt-4 text-white text-lg">Key-value and object storage over the same connection.</p>
          <p className="mt-4 text-gray-500">
            JetStream isn&apos;t just for streaming. NATS builds two higher-level
            abstractions on top: a key-value store and an object store. Same
            connection, same security model, no additional infrastructure.
          </p>

          <div className="mt-6">
            <KVStoreDemo />
          </div>

          <div className="mt-6">
            <InfoCard
              pages={[
                {
                  title: "Key-Value Store",
                  content: (
                    <p>
                      Get, put, delete, and <strong>watch</strong> keys in
                      real-time. Unlike Redis, watchers get updates pushed
                      instantly—no polling. Supports TTL, history, and atomic
                      compare-and-swap.
                    </p>
                  ),
                },
                {
                  title: "Watch for Changes",
                  content: (
                    <p>
                      Subscribe to key patterns like{" "}
                      <code className="text-[#4ade80]">user.123.&gt;</code> and
                      get notified on every change. Build reactive UIs,
                      configuration hot-reload, or distributed coordination—all
                      over your existing NATS connection.
                    </p>
                  ),
                },
                {
                  title: "Object Store",
                  content: (
                    <p>
                      Store large blobs (files, images, models) up to gigabytes.
                      NATS chunks them into JetStream messages, handles
                      replication, and reassembles on read. Like S3, but without
                      the separate service.
                    </p>
                  ),
                },
                {
                  title: "Replicated & Durable",
                  content: (
                    <p>
                      Both KV and Object Store inherit JetStream&apos;s replication.
                      Configure R=3 and your data survives server failures. No
                      Redis Sentinel, no cluster mode complexity.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <WhyItMatters>
            Redis is fast but needs its own cluster. S3 is durable but
            adds latency and another SDK. NATS KV and Object Store give
            you both—over the same connection you&apos;re already using for
            messaging. One system, fewer moving parts.
          </WhyItMatters>
        </section>
        </RevealSection>

        <div className="h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

        {/* Section 13: When to Use What */}
        <RevealSection>
        <section>
          <SectionHeader number="13" title="Putting It Together" id="summary" />
          <p className="mt-4 text-white text-lg">The right tool for each job.</p>
          <p className="mt-4 text-gray-500">
            NATS gives you a spectrum of guarantees. Most traffic can use simple
            pub/sub. Add queue groups for work distribution. Use JetStream where
            you need persistence and replay.
          </p>

          <div className="mt-6">
            <WhenToUseWhat />
          </div>

          <div className="mt-8 p-6 border border-[#333] rounded-lg bg-[#0a0a0a] text-center">
            <p className="text-lg mb-2">
              Start simple. Add complexity only when needed.
            </p>
            <p className="text-gray-500 text-sm">
              That&apos;s the NATS philosophy—and why it scales from IoT sensors
              to global financial systems.
            </p>
          </div>
        </section>
        </RevealSection>

        {/* Footer */}
        <footer className="pt-12 pb-8 text-center text-sm text-gray-500">
          <p>
            Built to explain{" "}
            <SmartLink href="https://nats.io">NATS</SmartLink>
          </p>
        </footer>
      </div>
    </main>
    </PageWrapper>
  );
}
