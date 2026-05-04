from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from .models import Task, Comment
from .serializers import TaskSerializer, TaskListSerializer, CommentSerializer
from projects.models import Project, ProjectMember


class TaskViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return TaskListSerializer
        return TaskSerializer

    def get_queryset(self):
        user = self.request.user
        qs = Task.objects.select_related('assigned_to', 'created_by', 'project')

        if user.role != 'admin':
            qs = qs.filter(project__members=user)

        # Filters
        project_id = self.request.query_params.get('project')
        if project_id:
            qs = qs.filter(project_id=project_id)

        status_filter = self.request.query_params.get('status')
        if status_filter:
            qs = qs.filter(status=status_filter)

        priority_filter = self.request.query_params.get('priority')
        if priority_filter:
            qs = qs.filter(priority=priority_filter)

        assigned_to = self.request.query_params.get('assigned_to')
        if assigned_to == 'me':
            qs = qs.filter(assigned_to=user)
        elif assigned_to:
            qs = qs.filter(assigned_to_id=assigned_to)

        overdue = self.request.query_params.get('overdue')
        if overdue == 'true':
            qs = qs.filter(due_date__lt=timezone.now().date()).exclude(status='done')

        return qs

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def update(self, request, *args, **kwargs):
        task = self.get_object()
        # Members can only update their own assigned tasks (status/comments)
        if request.user.role != 'admin' and task.project.owner != request.user:
            member = ProjectMember.objects.filter(project=task.project, user=request.user).first()
            if not member:
                return Response({'error': 'Permission denied'}, status=status.HTTP_403_FORBIDDEN)
            if member.role != 'admin' and task.assigned_to != request.user:
                # Can only update status
                allowed_fields = {'status'}
                if not set(request.data.keys()).issubset(allowed_fields):
                    return Response({'error': 'You can only update task status'}, status=status.HTTP_403_FORBIDDEN)
        return super().update(request, *args, **kwargs)

    @action(detail=True, methods=['post'], url_path='comments')
    def add_comment(self, request, pk=None):
        task = self.get_object()
        serializer = CommentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(task=task, author=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'], url_path='dashboard')
    def dashboard(self, request):
        user = request.user
        if user.role == 'admin':
            tasks = Task.objects.all()
        else:
            tasks = Task.objects.filter(project__members=user)

        today = timezone.now().date()
        return Response({
            'total': tasks.count(),
            'todo': tasks.filter(status='todo').count(),
            'in_progress': tasks.filter(status='in_progress').count(),
            'review': tasks.filter(status='review').count(),
            'done': tasks.filter(status='done').count(),
            'overdue': tasks.filter(due_date__lt=today).exclude(status='done').count(),
            'my_tasks': tasks.filter(assigned_to=user).count(),
            'high_priority': tasks.filter(priority__in=['high', 'critical']).exclude(status='done').count(),
        })